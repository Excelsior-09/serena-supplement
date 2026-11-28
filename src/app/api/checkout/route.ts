import { NextRequest, NextResponse } from "next/server";
import { PRODUCT_CONFIG, getOfferById, type OfferId } from "@/config/product";
import type { CountryCode } from "@/lib/i18n";
import {
  isValidOptionalEmail,
  isValidPhone,
  isValidPostalCode,
  normalizePhone,
  normalizePostalCode,
} from "@/lib/validation";
import {
  findDuplicateOrder,
  generateOrderId,
  saveOrder,
  updateOrderRecord,
  type OrderRecord,
} from "@/lib/orders-store";
import {
  formatMoroccoTimestamp,
  getPackLabel,
  sendOrderNotificationToTelegram,
  type FetchLike,
} from "@/lib/telegram";
import { recordAnalyticsEvent } from "@/lib/analytics-store";

export const PRODUCT_SKU = "PML009045";

export interface CheckoutRequestBody {
  customerName?: string;
  phone?: string;
  email?: string;
  note?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  country?: string;
  selectedBundle?: string;
  idempotencyKey?: string;
  privacyConsent?: boolean;
}

const VALID_COUNTRIES = new Set<CountryCode>(["ES", "PT"]);
const VALID_BUNDLES = new Set<OfferId>(["single", "double", "triple"]);

// In-flight locking to prevent concurrent double-click race conditions
const inFlightKeys = new Set<string>();

// In-memory sliding rate limiter: max 10 requests per minute per IP
const rateLimitMap = new Map<string, number[]>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxRequests = 10;
  const timestamps = (rateLimitMap.get(ip) || []).filter(
    (t) => now - t < windowMs
  );
  if (timestamps.length >= maxRequests) {
    return false;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return true;
}

function sanitizeInput(val: unknown, maxLen = 250): string {
  if (typeof val !== "string") return "";
  return val
    .replace(/[<>]/g, "") // Strip HTML angle brackets
    .replace(/[\x00-\x1F\x7F]/g, "") // Strip control characters
    .trim()
    .slice(0, maxLen);
}

export async function processCheckout(
  body: CheckoutRequestBody,
  fetchImpl?: FetchLike,
  clientIp = "127.0.0.1"
): Promise<{ status: number; body: Record<string, unknown> }> {
  if (!checkRateLimit(clientIp)) {
    return {
      status: 429,
      body: {
        error: "Too many requests. Please wait a moment before trying again.",
        code: "RATE_LIMITED",
      },
    };
  }

  const country = (sanitizeInput(body.country, 2) || "ES") as CountryCode;
  if (!VALID_COUNTRIES.has(country)) {
    return {
      status: 400,
      body: {
        error: "Invalid country. Only ES and PT are supported.",
        code: "INVALID_COUNTRY",
      },
    };
  }

  const selectedBundle = sanitizeInput(body.selectedBundle, 20) as OfferId;
  if (!VALID_BUNDLES.has(selectedBundle)) {
    return {
      status: 400,
      body: { error: "Invalid offer selection.", code: "INVALID_BUNDLE" },
    };
  }

  const customerName = sanitizeInput(body.customerName, 100);
  const rawPhone = sanitizeInput(body.phone, 30);
  const email = sanitizeInput(body.email, 120);
  const note = sanitizeInput(body.note, 300);
  const address = sanitizeInput(body.address, 200);
  const city = sanitizeInput(body.city, 100);
  const rawPostalCode = sanitizeInput(body.postalCode, 20);

  if (!customerName || !rawPhone || !address || !city || !rawPostalCode) {
    return {
      status: 400,
      body: { error: "Missing required customer fields.", code: "REQUIRED_FIELDS" },
    };
  }

  if (!body.privacyConsent) {
    return {
      status: 400,
      body: { error: "Privacy consent is required.", code: "CONSENT_REQUIRED" },
    };
  }

  if (!isValidPhone(rawPhone, country)) {
    return {
      status: 400,
      body: { error: "Invalid phone number.", code: "INVALID_PHONE" },
    };
  }

  if (!isValidPostalCode(rawPostalCode, country)) {
    return {
      status: 400,
      body: { error: "Invalid postal code.", code: "INVALID_POSTAL_CODE" },
    };
  }

  if (!isValidOptionalEmail(email)) {
    return {
      status: 400,
      body: { error: "Invalid email format.", code: "INVALID_EMAIL" },
    };
  }

  const phone = normalizePhone(rawPhone, country);
  const postalCode = normalizePostalCode(rawPostalCode, country);
  const idempotencyKey = sanitizeInput(body.idempotencyKey, 64) || undefined;

  if (idempotencyKey && inFlightKeys.has(idempotencyKey)) {
    return {
      status: 409,
      body: {
        error: "Order submission already in progress.",
        code: "DUPLICATE_ORDER",
      },
    };
  }

  const duplicate = await findDuplicateOrder({
    idempotencyKey,
    phone,
    selectedBundle,
    country,
  });

  if (duplicate) {
    return {
      status: 409,
      body: {
        error: "Duplicate order detected.",
        code: "DUPLICATE_ORDER",
        existingOrderId: duplicate.orderId,
      },
    };
  }

  if (idempotencyKey) inFlightKeys.add(idempotencyKey);

  try {
    const offer = getOfferById(selectedBundle);
    const unitPrice = Math.round((offer.priceEur / offer.bottles) * 100) / 100;
    const now = new Date();
    const orderTimestamp = now.toISOString();
    const packName = getPackLabel(offer.id, offer.bottles);

    const draftOrder: OrderRecord = {
      orderId: generateOrderId(country),
      idempotencyKey,
      customerName,
      phone,
      email: email || undefined,
      note: note || undefined,
      address,
      city,
      postalCode,
      country,
      productName: PRODUCT_CONFIG.name,
      productSku: PRODUCT_SKU,
      productQuantity: offer.bottles,
      selectedBundle: offer.id,
      unitPrice,
      totalPrice: offer.priceEur,
      currency: "EUR",
      paymentMethod: "COD",
      confirmed: false,
      orderTimestamp,
      orderStatus: "Pending Confirmation",
      telegram: {
        status: "in_flight",
        sentAt: orderTimestamp,
      },
    };

    await saveOrder(draftOrder);

    // Send Telegram Notification
    const telegramResult = await sendOrderNotificationToTelegram(
      {
        orderId: draftOrder.orderId,
        sku: PRODUCT_SKU,
        productName: PRODUCT_CONFIG.name,
        packName,
        quantity: offer.bottles,
        totalPrice: offer.priceEur,
        customerName,
        phone,
        email: email || undefined,
        country,
        city,
        postalCode,
        address,
        note: note || undefined,
        orderDate: now,
      },
      fetchImpl
    );

    const updatedOrder =
      (await updateOrderRecord(draftOrder.orderId, (current) => ({
        ...current,
        telegram: {
          status: telegramResult.success ? "sent" : "failed",
          messageId: telegramResult.messageId,
          sentAt: new Date().toISOString(),
          error: telegramResult.error,
        },
      }))) ?? draftOrder;

    if (!telegramResult.success) {
      return {
        status: 502,
        body: {
          error: "Unable to process order notification. Please try again.",
          code: "TELEGRAM_NOTIFICATION_FAILED",
          orderId: updatedOrder.orderId,
        },
      };
    }

    await recordAnalyticsEvent({
      type: "order_submit",
      country,
      offerId: offer.id,
      valueEur: offer.priceEur,
    });

    return {
      status: 201,
      body: {
        order: {
          orderId: updatedOrder.orderId,
          customerName: updatedOrder.customerName,
          phone: updatedOrder.phone,
          email: updatedOrder.email,
          address: updatedOrder.address,
          city: updatedOrder.city,
          postalCode: updatedOrder.postalCode,
          country: updatedOrder.country,
          productName: updatedOrder.productName,
          productQuantity: updatedOrder.productQuantity,
          selectedBundle: updatedOrder.selectedBundle,
          totalPrice: updatedOrder.totalPrice,
          currency: updatedOrder.currency,
          orderTimestamp: updatedOrder.orderTimestamp,
          orderStatus: updatedOrder.orderStatus,
        },
      },
    };
  } finally {
    if (idempotencyKey) inFlightKeys.delete(idempotencyKey);
  }
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      request.headers.get("x-real-ip") ||
      "127.0.0.1";

    const body = (await request.json().catch(() => ({}))) as CheckoutRequestBody;
    const result = await processCheckout(body, undefined, ip);
    return NextResponse.json(result.body, { status: result.status });
  } catch {
    return NextResponse.json(
      { error: "Unable to process checkout request.", code: "SERVER_ERROR" },
      { status: 500 }
    );
  }
}

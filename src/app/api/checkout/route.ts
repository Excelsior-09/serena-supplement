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
  type OrderRecord,
} from "@/lib/orders-store";
import {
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

// In-memory sliding rate limiter: max 15 requests per minute per IP
const rateLimitMap = new Map<string, number[]>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxRequests = 15;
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
    .replace(/[<>]/g, "")
    .replace(/[\x00-\x1F\x7F]/g, "")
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
    // Authoritative server-side offer pricing & SKU
    const offer = getOfferById(selectedBundle);
    const unitPrice = Math.round((offer.priceEur / offer.bottles) * 100) / 100;
    const now = new Date();
    const orderTimestamp = now.toISOString();
    const orderId = generateOrderId(country);
    const packName = getPackLabel(offer.id, offer.bottles);

    // Send Telegram notification first; only confirm order when Telegram returns ok: true
    const telegramResult = await sendOrderNotificationToTelegram(
      {
        orderId,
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

    if (!telegramResult.success) {
      if (telegramResult.notConfigured) {
        console.error(
          `[checkout] Server configuration error for order ${orderId}: Telegram credentials missing.`
        );
        return {
          status: 503,
          body: {
            error: "Order service is not configured on the server.",
            code: "TELEGRAM_NOT_CONFIGURED",
          },
        };
      }

      console.error(
        `[checkout] Telegram delivery failed for order ${orderId}: ${telegramResult.error ?? "unknown error"}`
      );
      return {
        status: 502,
        body: {
          error: "Unable to send order notification. Please try again.",
          code: "TELEGRAM_DELIVERY_FAILED",
        },
      };
    }

    // Telegram confirmed delivery — persist order record (non-fatal on read-only filesystems)
    const confirmedOrder: OrderRecord = {
      orderId,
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
        status: "sent",
        messageId: telegramResult.messageId,
        sentAt: new Date().toISOString(),
      },
    };

    await saveOrder(confirmedOrder).catch((err) => {
      console.error(
        `[checkout] Order ${orderId} sent to Telegram, but persistence failed:`,
        err instanceof Error ? err.message : "unknown"
      );
    });

    await recordAnalyticsEvent({
      type: "order_submit",
      country,
      offerId: offer.id,
      valueEur: offer.priceEur,
    }).catch(() => {});

    return {
      status: 201,
      body: {
        order: {
          orderId: confirmedOrder.orderId,
          customerName: confirmedOrder.customerName,
          phone: confirmedOrder.phone,
          email: confirmedOrder.email,
          address: confirmedOrder.address,
          city: confirmedOrder.city,
          postalCode: confirmedOrder.postalCode,
          country: confirmedOrder.country,
          productName: confirmedOrder.productName,
          productQuantity: confirmedOrder.productQuantity,
          selectedBundle: confirmedOrder.selectedBundle,
          totalPrice: confirmedOrder.totalPrice,
          currency: confirmedOrder.currency,
          orderTimestamp: confirmedOrder.orderTimestamp,
          orderStatus: confirmedOrder.orderStatus,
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
  } catch (err) {
    console.error(
      "[checkout] Unhandled checkout error:",
      err instanceof Error ? err.message : "unknown"
    );
    return NextResponse.json(
      { error: "Unable to process checkout request.", code: "SERVER_ERROR" },
      { status: 500 }
    );
  }
}

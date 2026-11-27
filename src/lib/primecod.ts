import type { BundleOffer } from "@/config/product";
import type { OrderRecord, PrimeCodSyncInfo } from "./orders-store";

export interface PrimeCodProductItem {
  sku: string;
  quantity: number;
  price: number;
  total: number;
}

export interface PrimeCodLeadPayload {
  name: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  zip_code: string;
  country_code: "es" | "pt";
  shipping_fees: number;
  total_price: number;
  products: PrimeCodProductItem[];
  note: string;
  is_cod: true;
  confirmed: false;
}

/**
 * Resolves the PrimeCOD leads API endpoint cleanly regardless of whether
 * the base URL was configured with or without trailing '/api' or slashes.
 */
export function getPrimeCodLeadEndpoint(baseUrl: string): string {
  const cleanBase = baseUrl.trim().replace(/\/+$/, "");
  if (cleanBase.endsWith("/api")) {
    return `${cleanBase}/leads`;
  }
  return `${cleanBase}/api/leads`;
}

export function getPrimeCodConfig(): {
  baseUrl: string;
  token: string;
  productSku: string;
} {
  const baseUrl = (
    process.env.PRIMECOD_API_BASE_URL?.trim() || "https://api.primecod.app/api"
  ).replace(/\/+$/, "");
  const token = process.env.PRIMECOD_API_TOKEN?.trim() || "";
  // Default to confirmed account SKU PML009045 if not overridden by env
  const productSku =
    process.env.PRIMECOD_PRODUCT_SKU?.trim() || "PML009045";
  return { baseUrl, token, productSku };
}

/**
 * Builds the exact PrimeCOD lead payload using server-trusted offer pricing.
 * Preserves exact totals (€39.99, €59.99, €74.99).
 */
export function buildPrimeCodLeadPayload(params: {
  order: Pick<
    OrderRecord,
    | "customerName"
    | "phone"
    | "email"
    | "address"
    | "city"
    | "postalCode"
    | "country"
  >;
  offer: BundleOffer;
  sku: string;
}): PrimeCodLeadPayload {
  const { order, offer, sku } = params;
  const twoDecimalUnitPrice =
    Math.round((offer.priceEur / offer.bottles) * 100) / 100;

  const payload: PrimeCodLeadPayload = {
    name: order.customerName,
    phone: order.phone,
    address: order.address,
    city: order.city,
    zip_code: order.postalCode,
    country_code: order.country === "PT" ? "pt" : "es",
    shipping_fees: 0,
    total_price: offer.priceEur,
    products: [
      {
        sku,
        quantity: offer.bottles,
        price: twoDecimalUnitPrice,
        total: offer.priceEur,
      },
    ],
    note: "SerenaVía Cortisol Balance — Cash on Delivery",
    is_cod: true,
    confirmed: false,
  };

  if (order.email) {
    payload.email = order.email;
  }

  return payload;
}

export type FetchLike = typeof fetch;

/**
 * Submits a validated COD order to PrimeCOD POST /api/leads.
 * Never logs, exposes, or transmits PRIMECOD_API_TOKEN to client.
 * Handles timeouts safely as `uncertain_timeout` so duplicate leads are not created.
 */
export async function submitLeadToPrimeCod(params: {
  order: OrderRecord;
  offer: BundleOffer;
  fetchImpl?: FetchLike;
}): Promise<PrimeCodSyncInfo> {
  const { baseUrl, token, productSku } = getPrimeCodConfig();
  const now = new Date().toISOString();

  if (!productSku) {
    return {
      mode: "manual_fallback",
      syncStatus: "missing_sku",
      lastAttemptAt: now,
      message:
        "PRIMECOD_PRODUCT_SKU is not configured. Order saved for manual export.",
    };
  }

  if (!token) {
    return {
      mode: "manual_fallback",
      syncStatus: "manual_export_ready",
      lastAttemptAt: now,
      message:
        "PRIMECOD_API_TOKEN is not configured. Order saved for manual export.",
    };
  }

  const payload = buildPrimeCodLeadPayload({
    order: params.order,
    offer: params.offer,
    sku: productSku,
  });

  const doFetch = params.fetchImpl ?? fetch;
  const endpoint = getPrimeCodLeadEndpoint(baseUrl);

  try {
    const response = await doFetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    });

    const data = (await response.json().catch(() => ({}))) as Record<
      string,
      unknown
    >;

    if (!response.ok) {
      return {
        mode: "api",
        syncStatus: "failed",
        httpStatus: response.status,
        lastAttemptAt: now,
        message: `PrimeCOD rejected lead submission (HTTP ${response.status}).`,
      };
    }

    const nestedData =
      typeof data.data === "object" && data.data !== null
        ? (data.data as Record<string, unknown>)
        : undefined;

    const externalReference =
      typeof data.reference === "string"
        ? data.reference
        : typeof data.id === "string" || typeof data.id === "number"
          ? String(data.id)
          : typeof data.lead_id === "string" || typeof data.lead_id === "number"
            ? String(data.lead_id)
            : nestedData &&
                (typeof nestedData.id === "string" ||
                  typeof nestedData.id === "number")
              ? String(nestedData.id)
              : undefined;

    return {
      mode: "api",
      syncStatus: "synced",
      httpStatus: response.status,
      externalReference,
      lastAttemptAt: now,
      message: "Lead successfully registered with PrimeCOD.",
    };
  } catch (error) {
    const isTimeout =
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError");

    return {
      mode: "api",
      syncStatus: isTimeout ? "uncertain_timeout" : "failed",
      lastAttemptAt: now,
      message: isTimeout
        ? "PrimeCOD connection timed out after request dispatch. Flagged for verification."
        : "PrimeCOD network request failed.",
    };
  }
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? "");
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildPrimeCodCsv(orders: OrderRecord[]): string {
  const headers = [
    "order_reference",
    "order_status",
    "country_code",
    "customer_name",
    "customer_phone",
    "customer_email",
    "shipping_address",
    "shipping_city",
    "shipping_postal_code",
    "product_name",
    "product_sku",
    "bundle_code",
    "quantity",
    "unit_price_eur",
    "total_price_eur",
    "currency",
    "payment_method",
    "confirmed",
    "created_at",
    "primecod_sync_status",
    "primecod_external_ref",
  ];

  const rows = orders.map((order) =>
    [
      order.orderId,
      order.orderStatus,
      order.country.toLowerCase(),
      order.customerName,
      order.phone,
      order.email ?? "",
      order.address,
      order.city,
      order.postalCode,
      order.productName,
      order.productSku,
      order.selectedBundle,
      order.productQuantity,
      order.unitPrice.toFixed(2),
      order.totalPrice.toFixed(2),
      order.currency,
      "COD",
      String(order.confirmed),
      order.orderTimestamp,
      order.primeCod.syncStatus,
      order.primeCod.externalReference ?? "",
    ]
      .map(escapeCsvCell)
      .join(",")
  );

  return [headers.join(","), ...rows].join("\r\n");
}

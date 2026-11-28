import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import type { CountryCode } from "./i18n";
import type { OfferId } from "@/config/product";

export type OrderStatus =
  | "Pending Confirmation"
  | "Confirmed"
  | "Delivered"
  | "Returned / Refused"
  | "Cancelled";

export type TelegramNotificationStatus =
  | "in_flight"
  | "sent"
  | "failed"
  | "missing_credentials";

export interface TelegramNotificationInfo {
  status: TelegramNotificationStatus;
  messageId?: number;
  sentAt?: string;
  error?: string;
}

export interface OrderRecord {
  orderId: string;
  idempotencyKey?: string;
  customerName: string;
  phone: string;
  email?: string;
  note?: string;
  address: string;
  city: string;
  postalCode: string;
  country: CountryCode;
  productName: string;
  productSku: string;
  productQuantity: number;
  selectedBundle: OfferId;
  unitPrice: number;
  totalPrice: number;
  currency: "EUR";
  paymentMethod: "COD";
  confirmed: boolean;
  orderTimestamp: string;
  orderStatus: OrderStatus;
  telegram: TelegramNotificationInfo;
}

// In-memory store as a reliable fallback for read-only serverless environments (e.g. Vercel)
let memoryOrders: OrderRecord[] = [];

function getDataDir(): string {
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return path.join(os.tmpdir(), "serenavia-data");
  }
  return path.join(process.cwd(), "data");
}

function getOrdersFile(): string {
  return path.join(getDataDir(), "orders.json");
}

async function ensureOrdersFile(): Promise<boolean> {
  try {
    const dir = getDataDir();
    const file = getOrdersFile();
    await fs.mkdir(dir, { recursive: true });
    try {
      await fs.access(file);
    } catch {
      await fs.writeFile(file, "[]", "utf-8");
    }
    return true;
  } catch {
    return false;
  }
}

export async function readOrders(): Promise<OrderRecord[]> {
  try {
    const ready = await ensureOrdersFile();
    if (!ready) return [...memoryOrders];
    const raw = await fs.readFile(getOrdersFile(), "utf-8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [...memoryOrders];
    return parsed.map((o) => ({
      ...o,
      telegram: o.telegram ?? {
        status: "sent",
        sentAt: o.orderTimestamp,
      },
    }));
  } catch {
    return [...memoryOrders];
  }
}

async function writeOrders(orders: OrderRecord[]): Promise<void> {
  memoryOrders = orders;
  try {
    const ready = await ensureOrdersFile();
    if (!ready) return;
    await fs.writeFile(getOrdersFile(), JSON.stringify(orders, null, 2), "utf-8");
  } catch {
    // Ignore filesystem write errors in read-only serverless environments;
    // in-memory store remains updated for the current instance.
  }
}

export function generateOrderId(country: CountryCode): string {
  const date = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `SV-${country}-${date}-${rand}`;
}

export async function findDuplicateOrder(params: {
  idempotencyKey?: string;
  phone: string;
  selectedBundle: OfferId;
  country: CountryCode;
}): Promise<OrderRecord | null> {
  const orders = await readOrders();
  const tenMinutesAgo = Date.now() - 10 * 60 * 1000;

  for (const order of orders) {
    // Only treat successfully sent orders as duplicates so failed attempts can be retried
    if (order.telegram?.status !== "sent") continue;

    if (params.idempotencyKey && order.idempotencyKey === params.idempotencyKey) {
      return order;
    }
    const orderTime = new Date(order.orderTimestamp).getTime();
    if (
      orderTime >= tenMinutesAgo &&
      order.phone === params.phone &&
      order.selectedBundle === params.selectedBundle &&
      order.country === params.country
    ) {
      return order;
    }
  }
  return null;
}

export async function saveOrder(order: OrderRecord): Promise<OrderRecord> {
  const orders = await readOrders();
  orders.unshift(order);
  await writeOrders(orders);
  return order;
}

export async function updateOrderRecord(
  orderId: string,
  updater: (current: OrderRecord) => OrderRecord
): Promise<OrderRecord | null> {
  const orders = await readOrders();
  const index = orders.findIndex((o) => o.orderId === orderId);
  if (index === -1) return null;
  orders[index] = updater(orders[index]);
  await writeOrders(orders);
  return orders[index];
}

export async function getOrderById(orderId: string): Promise<OrderRecord | null> {
  const orders = await readOrders();
  return orders.find((o) => o.orderId === orderId) ?? null;
}

export async function updateOrderStatus(
  orderId: string,
  orderStatus: OrderStatus
): Promise<OrderRecord | null> {
  return updateOrderRecord(orderId, (current) => ({
    ...current,
    orderStatus,
  }));
}

function escapeCsvCell(val: unknown): string {
  if (val === null || val === undefined) return "";
  const str = String(val);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildOrdersCsv(orders: OrderRecord[]): string {
  const headers = [
    "order_id",
    "order_status",
    "country",
    "customer_name",
    "customer_phone",
    "customer_email",
    "customer_note",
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
    "order_timestamp",
    "telegram_status",
    "telegram_message_id",
  ];

  const rows = orders.map((order) =>
    [
      order.orderId,
      order.orderStatus,
      order.country,
      order.customerName,
      order.phone,
      order.email ?? "",
      order.note ?? "",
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
      order.paymentMethod,
      String(order.confirmed),
      order.orderTimestamp,
      order.telegram?.status ?? "unknown",
      order.telegram?.messageId ?? "",
    ]
      .map(escapeCsvCell)
      .join(",")
  );

  return [headers.join(","), ...rows].join("\r\n");
}

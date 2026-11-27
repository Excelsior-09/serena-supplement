import fs from "node:fs/promises";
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

export type PrimeCodSyncStatus =
  | "in_flight"
  | "synced"
  | "failed"
  | "uncertain_timeout"
  | "missing_sku"
  | "manual_export_ready";

export interface PrimeCodSyncInfo {
  mode: "api" | "manual_fallback";
  syncStatus: PrimeCodSyncStatus;
  externalReference?: string;
  httpStatus?: number;
  lastAttemptAt: string;
  message: string;
}

export interface OrderRecord {
  orderId: string;
  idempotencyKey?: string;
  customerName: string;
  phone: string;
  email?: string;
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
  primeCod: PrimeCodSyncInfo;
}

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

async function ensureOrdersFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(ORDERS_FILE);
  } catch {
    await fs.writeFile(ORDERS_FILE, "[]", "utf-8");
  }
}

export async function readOrders(): Promise<OrderRecord[]> {
  await ensureOrdersFile();
  const raw = await fs.readFile(ORDERS_FILE, "utf-8");
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeOrders(orders: OrderRecord[]): Promise<void> {
  await ensureOrdersFile();
  await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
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

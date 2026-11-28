import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { CountryCode } from "./i18n";
import type { OfferId } from "@/config/product";
import type { OrderRecord } from "./orders-store";

export type AnalyticsEventType =
  | "page_visit"
  | "offer_select"
  | "form_start"
  | "order_submit";

export interface AnalyticsEvent {
  type: AnalyticsEventType;
  country: CountryCode;
  offerId?: OfferId;
  valueEur?: number;
  timestamp: string;
}

let memoryEvents: AnalyticsEvent[] = [];

function getDataDir(): string {
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return path.join(os.tmpdir(), "serenavia-data");
  }
  return path.join(process.cwd(), "data");
}

function getAnalyticsFile(): string {
  return path.join(getDataDir(), "analytics.json");
}

async function ensureAnalyticsFile(): Promise<boolean> {
  try {
    const dir = getDataDir();
    const file = getAnalyticsFile();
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

export async function readAnalyticsEvents(): Promise<AnalyticsEvent[]> {
  try {
    const ready = await ensureAnalyticsFile();
    if (!ready) return [...memoryEvents];
    const raw = await fs.readFile(getAnalyticsFile(), "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...memoryEvents];
  } catch {
    return [...memoryEvents];
  }
}

export async function recordAnalyticsEvent(
  event: Omit<AnalyticsEvent, "timestamp">
): Promise<AnalyticsEvent> {
  const fullEvent: AnalyticsEvent = {
    ...event,
    timestamp: new Date().toISOString(),
  };

  const events = await readAnalyticsEvents();
  events.push(fullEvent);
  memoryEvents = events;

  try {
    const ready = await ensureAnalyticsFile();
    if (ready) {
      await fs.writeFile(
        getAnalyticsFile(),
        JSON.stringify(events, null, 2),
        "utf-8"
      );
    }
  } catch {
    // Non-fatal on read-only serverless filesystems
  }

  return fullEvent;
}

export interface StoreMetrics {
  pageVisits: number;
  offerSelections: number;
  formStarts: number;
  orderSubmissions: number;
  confirmedOrders: number;
  deliveredOrders: number;
  returnedOrRefusedOrders: number;
  codDeliverySuccessRate: number | null;
  returnAndRefusalRate: number | null;
  averageOrderValueEur: number | null;
  totalRevenueEur: number;
  dailyAdBudgetEur: number;
}

export function computeStoreMetrics(
  events: AnalyticsEvent[],
  orders: OrderRecord[]
): StoreMetrics {
  const pageVisits = events.filter((e) => e.type === "page_visit").length;
  const offerSelections = events.filter((e) => e.type === "offer_select").length;
  const formStarts = events.filter((e) => e.type === "form_start").length;
  const orderSubmissions = orders.length;

  const confirmedOrders = orders.filter(
    (o) => o.orderStatus === "Confirmed" || o.orderStatus === "Delivered"
  ).length;
  const deliveredOrders = orders.filter(
    (o) => o.orderStatus === "Delivered"
  ).length;
  const returnedOrRefusedOrders = orders.filter(
    (o) => o.orderStatus === "Returned / Refused"
  ).length;

  const finalizedCod = deliveredOrders + returnedOrRefusedOrders;
  const codDeliverySuccessRate =
    finalizedCod > 0 ? Math.round((deliveredOrders / finalizedCod) * 1000) / 10 : null;
  const returnAndRefusalRate =
    finalizedCod > 0
      ? Math.round((returnedOrRefusedOrders / finalizedCod) * 1000) / 10
      : null;

  const totalRevenueEur = orders.reduce((sum, o) => sum + o.totalPrice, 0);
  const averageOrderValueEur =
    orders.length > 0
      ? Math.round((totalRevenueEur / orders.length) * 100) / 100
      : null;

  return {
    pageVisits,
    offerSelections,
    formStarts,
    orderSubmissions,
    confirmedOrders,
    deliveredOrders,
    returnedOrRefusedOrders,
    codDeliverySuccessRate,
    returnAndRefusalRate,
    averageOrderValueEur,
    totalRevenueEur: Math.round(totalRevenueEur * 100) / 100,
    dailyAdBudgetEur: 25,
  };
}

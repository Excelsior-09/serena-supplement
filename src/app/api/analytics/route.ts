import { NextRequest, NextResponse } from "next/server";
import {
  computeStoreMetrics,
  readAnalyticsEvents,
  recordAnalyticsEvent,
  type AnalyticsEventType,
} from "@/lib/analytics-store";
import { readOrders } from "@/lib/orders-store";
import type { CountryCode } from "@/lib/i18n";
import type { OfferId } from "@/config/product";

const VALID_TYPES = new Set<AnalyticsEventType>([
  "page_visit",
  "offer_select",
  "form_start",
  "order_submit",
]);

export async function GET() {
  const [events, orders] = await Promise.all([
    readAnalyticsEvents(),
    readOrders(),
  ]);
  const metrics = computeStoreMetrics(events, orders);
  return NextResponse.json({ metrics });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      type?: AnalyticsEventType;
      country?: CountryCode;
      offerId?: OfferId;
      valueEur?: number;
    };

    if (!body.type || !VALID_TYPES.has(body.type)) {
      return NextResponse.json({ ok: true, ignored: true }, { status: 200 });
    }

    const country: CountryCode = body.country === "PT" ? "PT" : "ES";
    const event = await recordAnalyticsEvent({
      type: body.type,
      country,
      offerId: body.offerId,
      valueEur: typeof body.valueEur === "number" ? body.valueEur : undefined,
    });

    return NextResponse.json({ event }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: true, ignored: true }, { status: 200 });
  }
}

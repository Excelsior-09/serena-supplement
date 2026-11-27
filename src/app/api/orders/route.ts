import { NextRequest, NextResponse } from "next/server";
import {
  getOrderById,
  readOrders,
  updateOrderStatus,
  type OrderStatus,
} from "@/lib/orders-store";
import {
  processPrimeCodCheckout,
  type CheckoutRequestBody,
} from "@/app/api/checkout/primecod/route";

const VALID_STATUSES = new Set<OrderStatus>([
  "Pending Confirmation",
  "Confirmed",
  "Delivered",
  "Returned / Refused",
  "Cancelled",
]);

function isAuthorizedAdmin(request: NextRequest): boolean {
  const adminKey = process.env.ADMIN_SECRET_KEY?.trim();
  const authHeader = request.headers.get("authorization") || "";
  const headerKey = request.headers.get("x-admin-key") || "";

  if (adminKey) {
    if (headerKey === adminKey) return true;
    if (authHeader.startsWith("Bearer ") && authHeader.slice(7) === adminKey) {
      return true;
    }
    return false;
  }

  // If no ADMIN_SECRET_KEY is configured in development, restrict to localhost
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "127.0.0.1";
  return ip === "127.0.0.1" || ip === "::1" || ip === "localhost";
}

export async function GET(request: NextRequest) {
  const orderId = request.nextUrl.searchParams.get("orderId");

  if (orderId) {
    const order = await getOrderById(orderId);
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    // Return sanitized customer data for customer confirmation display
    return NextResponse.json({
      order: {
        orderId: order.orderId,
        productName: order.productName,
        productQuantity: order.productQuantity,
        selectedBundle: order.selectedBundle,
        totalPrice: order.totalPrice,
        currency: order.currency,
        orderStatus: order.orderStatus,
        orderTimestamp: order.orderTimestamp,
        customerName: order.customerName,
        city: order.city,
        country: order.country,
      },
    });
  }

  // Listing all orders requires administrative authorization
  if (!isAuthorizedAdmin(request)) {
    return NextResponse.json(
      { error: "Unauthorized access to customer order database." },
      { status: 401 }
    );
  }

  const orders = await readOrders();
  return NextResponse.json({ orders });
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      request.headers.get("x-real-ip") ||
      "127.0.0.1";

    const body = (await request.json().catch(() => ({}))) as CheckoutRequestBody;
    const result = await processPrimeCodCheckout(body, undefined, ip);
    return NextResponse.json(result.body, { status: result.status });
  } catch {
    return NextResponse.json(
      { error: "Unable to process order request.", code: "SERVER_ERROR" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  if (!isAuthorizedAdmin(request)) {
    return NextResponse.json(
      { error: "Unauthorized access." },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json().catch(() => ({}))) as {
      orderId?: string;
      orderStatus?: OrderStatus;
    };

    if (
      !body.orderId ||
      !body.orderStatus ||
      !VALID_STATUSES.has(body.orderStatus)
    ) {
      return NextResponse.json(
        { error: "Invalid orderId or status." },
        { status: 400 }
      );
    }

    const updated = await updateOrderStatus(body.orderId, body.orderStatus);
    if (!updated) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    return NextResponse.json({ order: updated });
  } catch {
    return NextResponse.json(
      { error: "Unable to update order." },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { readOrders } from "@/lib/orders-store";
import { buildPrimeCodCsv } from "@/lib/primecod";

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

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "127.0.0.1";
  return ip === "127.0.0.1" || ip === "::1" || ip === "localhost";
}

export async function GET(request: NextRequest) {
  if (!isAuthorizedAdmin(request)) {
    return NextResponse.json(
      { error: "Unauthorized access to order exports." },
      { status: 401 }
    );
  }

  const orders = await readOrders();
  const csv = buildPrimeCodCsv(orders);

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="serenavia-primecod-orders-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}

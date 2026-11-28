"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Download, RefreshCw } from "lucide-react";
import { formatEur } from "@/config/product";
import type { OrderRecord, OrderStatus } from "@/lib/orders-store";
import type { StoreMetrics } from "@/lib/analytics-store";

const STATUS_OPTIONS: OrderStatus[] = [
  "Pending Confirmation",
  "Confirmed",
  "Delivered",
  "Returned / Refused",
  "Cancelled",
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [metrics, setMetrics] = useState<StoreMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [ordersRes, metricsRes] = await Promise.all([
        fetch("/api/orders"),
        fetch("/api/analytics"),
      ]);
      if (ordersRes.ok) {
        const data = (await ordersRes.json()) as { orders: OrderRecord[] };
        setOrders(data.orders ?? []);
      }
      if (metricsRes.ok) {
        const data = (await metricsRes.json()) as { metrics: StoreMetrics };
        setMetrics(data.metrics ?? null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleStatusChange = async (
    orderId: string,
    orderStatus: OrderStatus
  ) => {
    const res = await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, orderStatus }),
    });
    if (res.ok) {
      await loadData();
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D5B4C]">
            TOUMI TRADING · COD OPERATIONS
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#1F2A24]">
            SerenaVía Orders &amp; Testing Metrics
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void loadData()}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE5D7] bg-white px-4 py-2.5 text-xs font-semibold text-[#1F2A24] hover:bg-[#F6F0E7]"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
          <a
            href="/api/orders/export"
            className="inline-flex items-center gap-2 rounded-xl bg-[#3D5B4C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2E463A]"
          >
            <Download className="h-4 w-4" />
            Export Orders CSV
          </a>
        </div>
      </div>

      {/* KPIs */}
      {metrics && (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
          {[
            { label: "Page Visits", value: String(metrics.pageVisits) },
            { label: "Offer Selections", value: String(metrics.offerSelections) },
            { label: "Form Starts", value: String(metrics.formStarts) },
            { label: "Order Submissions", value: String(metrics.orderSubmissions) },
            {
              label: "Avg Order Value",
              value:
                metrics.averageOrderValueEur !== null
                  ? formatEur(metrics.averageOrderValueEur)
                  : "—",
            },
            { label: "Confirmed Orders", value: String(metrics.confirmedOrders) },
            { label: "Delivered Orders", value: String(metrics.deliveredOrders) },
            {
              label: "COD Delivery Rate",
              value:
                metrics.codDeliverySuccessRate !== null
                  ? `${metrics.codDeliverySuccessRate}%`
                  : "—",
            },
            {
              label: "Return / Refusal Rate",
              value:
                metrics.returnAndRefusalRate !== null
                  ? `${metrics.returnAndRefusalRate}%`
                  : "—",
            },
            {
              label: "Daily Test Budget",
              value: formatEur(metrics.dailyAdBudgetEur),
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-[#DCE5D7] bg-white p-4"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#55635B]">
                {kpi.label}
              </div>
              <div className="mt-1 text-xl font-bold text-[#3D5B4C]">
                {kpi.value}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Orders Table */}
      <div className="mt-8 overflow-x-auto rounded-2xl border border-[#DCE5D7] bg-white">
        <table className="w-full min-w-[780px] text-left text-sm">
          <thead className="border-b border-[#DCE5D7] bg-[#F6F0E7] text-xs uppercase tracking-wider text-[#55635B]">
            <tr>
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Country / Address</th>
              <th className="px-4 py-3">Bundle</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Telegram</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE5D7]">
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-[#55635B]">
                  Loading orders...
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-[#55635B]">
                  No orders recorded yet.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.orderId}>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-[#3D5B4C]">
                    {order.orderId}
                    <div className="mt-0.5 text-[11px] font-normal text-[#55635B]">
                      {new Date(order.orderTimestamp).toLocaleString()}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-[#1F2A24]">
                      {order.customerName}
                    </div>
                    <div className="text-xs text-[#55635B]">{order.phone}</div>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#55635B]">
                    <span className="font-semibold text-[#1F2A24]">
                      {order.country}
                    </span>{" "}
                    · {order.address}, {order.postalCode} {order.city}
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {order.selectedBundle} ({order.productQuantity}x)
                  </td>
                  <td className="px-4 py-3 font-semibold text-[#3D5B4C]">
                    {formatEur(order.totalPrice)}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#55635B]">
                    {order.telegram?.status ?? "sent"}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={order.orderStatus}
                      onChange={(e) =>
                        void handleStatusChange(
                          order.orderId,
                          e.target.value as OrderStatus
                        )
                      }
                      className="rounded-lg border border-[#DCE5D7] bg-[#F6F0E7] px-2.5 py-1.5 text-xs font-medium text-[#1F2A24]"
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Mail } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { formatEur } from "@/config/product";
import { useStore } from "@/context/StoreContext";
import type { OrderRecord } from "@/lib/orders-store";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") ?? "";
  const { t } = useStore();

  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [loading, setLoading] = useState(Boolean(orderId));

  useEffect(() => {
    if (!orderId) {
      setLoading(false);
      return;
    }

    const cached = window.sessionStorage.getItem(`serenavia_order_${orderId}`);
    if (cached) {
      try {
        setOrder(JSON.parse(cached) as OrderRecord);
        setLoading(false);
        return;
      } catch {
        // fallback to API
      }
    }

    fetch(`/api/orders?orderId=${encodeURIComponent(orderId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { order?: OrderRecord } | null) => {
        if (data?.order) {
          setOrder(data.order);
          const purchaseKey = `serenavia_fbq_purchase_${orderId}`;
          if (typeof window !== "undefined" && !window.sessionStorage.getItem(purchaseKey)) {
            window.sessionStorage.setItem(purchaseKey, "1");
            if ((window as unknown as { fbq?: (...args: unknown[]) => void }).fbq) {
              (window as unknown as { fbq: (...args: unknown[]) => void }).fbq("track", "Purchase", {
                content_name: data.order.productName,
                value: data.order.totalPrice,
                currency: "EUR",
                num_items: data.order.productQuantity,
              });
            }
          }
        }
      })
      .finally(() => setLoading(false));
  }, [orderId]);

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-3xl border border-[#DCE5D7] bg-white p-6 shadow-sm sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#DCE5D7] text-[#3D5B4C]">
          <CheckCircle2 className="h-6 w-6" />
        </div>

        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#3D5B4C]">
          {t.thankYou.eyebrow}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1F2A24] sm:text-4xl">
          {t.thankYou.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#55635B]">
          {t.thankYou.subtitle}
        </p>

        {loading ? (
          <div className="mt-6 rounded-2xl border border-[#DCE5D7] bg-[#F6F0E7] p-5 text-sm text-[#55635B]">
            ...
          </div>
        ) : order ? (
          <div className="mt-6 space-y-4">
            <div className="grid gap-3 rounded-2xl border border-[#DCE5D7] bg-[#F6F0E7] p-5 sm:grid-cols-2">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#55635B]">
                  {t.thankYou.orderIdLabel}
                </div>
                <div className="mt-1 font-mono text-base font-bold text-[#3D5B4C]">
                  {order.orderId}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#55635B]">
                  {t.thankYou.statusLabel}
                </div>
                <div className="mt-1 inline-flex rounded-full bg-[#D7B68A]/35 px-3 py-0.5 text-xs font-semibold text-[#1F2A24]">
                  {t.thankYou.statusPending}
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#DCE5D7] p-5">
                <h2 className="font-serif text-lg font-semibold text-[#1F2A24]">
                  {t.thankYou.summaryTitle}
                </h2>
                <dl className="mt-3 space-y-1.5 text-sm text-[#55635B]">
                  <div className="flex justify-between">
                    <dt>{t.orderForm.productLabel}</dt>
                    <dd className="font-medium text-[#1F2A24]">
                      {order.productName}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>{t.orderForm.quantityLabel}</dt>
                    <dd className="font-medium text-[#1F2A24]">
                      {order.productQuantity}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-[#DCE5D7] pt-2 font-bold text-[#3D5B4C]">
                    <dt>{t.orderForm.totalLabel}</dt>
                    <dd>{formatEur(order.totalPrice)}</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl border border-[#DCE5D7] p-5">
                <h2 className="font-serif text-lg font-semibold text-[#1F2A24]">
                  {t.thankYou.customerTitle}
                </h2>
                <div className="mt-3 space-y-1 text-sm text-[#55635B]">
                  <p className="font-medium text-[#1F2A24]">
                    {order.customerName}
                  </p>
                  <p>{order.phone}</p>
                  <p>{order.address}</p>
                  <p>
                    {order.postalCode} {order.city} ({order.country})
                  </p>
                  {order.email && <p>{order.email}</p>}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        <div className="mt-6 rounded-2xl border border-[#DCE5D7] bg-[#DCE5D7]/35 p-5">
          <h2 className="font-serif text-lg font-semibold text-[#1F2A24]">
            {t.thankYou.nextStepsTitle}
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#55635B]">
            {t.thankYou.nextSteps.map((step) => (
              <li key={step} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3D5B4C]" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-xl bg-[#3D5B4C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2E463A]"
          >
            {t.thankYou.backHome}
          </Link>
          <a
            href={`mailto:${BRAND_CONFIG.email}`}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE5D7] bg-white px-5 py-3 text-sm font-medium text-[#1F2A24] transition hover:bg-[#F6F0E7]"
          >
            <Mail className="h-4 w-4 text-[#3D5B4C]" />
            <span>{t.thankYou.contactSupport}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-[#55635B]">
          ...
        </div>
      }
    >
      <ThankYouContent />
    </Suspense>
  );
}

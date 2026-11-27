"use client";

import React, { useEffect, useState } from "react";
import { formatEur } from "@/config/product";
import { useStore } from "@/context/StoreContext";

export function StickyBar() {
  const { selectedOffer, t } = useStore();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById("hero-cta");
    const orderForm = document.getElementById("order-form");
    const footer = document.querySelector("footer");
    if (!heroCta || !orderForm) return;

    let heroPassed = false;
    let formInView = false;
    let footerInView = false;

    const update = () => setVisible(heroPassed && !formInView && !footerInView);

    const heroObs = new IntersectionObserver(
      ([entry]) => {
        heroPassed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        update();
      },
      { threshold: 0 }
    );

    const formObs = new IntersectionObserver(
      ([entry]) => {
        formInView = entry.isIntersecting;
        update();
      },
      { threshold: 0.08 }
    );

    const footerObs = footer
      ? new IntersectionObserver(
          ([entry]) => {
            footerInView = entry.isIntersecting;
            update();
          },
          { threshold: 0.05 }
        )
      : null;

    heroObs.observe(heroCta);
    formObs.observe(orderForm);
    if (footer && footerObs) footerObs.observe(footer);

    return () => {
      heroObs.disconnect();
      formObs.disconnect();
      footerObs?.disconnect();
    };
  }, []);

  if (!visible) return null;

  const bottleWord =
    selectedOffer.bottles === 1
      ? t.offers.bottleSingular
      : t.offers.bottlePlural;

  return (
    <div
      role="region"
      aria-label="Resumen de pack seleccionado"
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#DCE5D7] bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-lg backdrop-blur-sm transition-transform duration-300 md:hidden"
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div>
          <div className="text-xs font-medium text-[#55635B]">
            {selectedOffer.bottles} {bottleWord} · {selectedOffer.capsules}{" "}
            {t.offers.capsulesLabel}
          </div>
          <div className="text-lg font-bold text-[#3D5B4C]">
            {formatEur(selectedOffer.priceEur)}
          </div>
        </div>
        <a
          href="#offer-selector"
          className="rounded-xl bg-[#3D5B4C] px-4 py-3 text-xs font-semibold tracking-wide text-white transition hover:bg-[#2E463A] focus:outline-none focus:ring-2 focus:ring-[#3D5B4C]"
        >
          {t.stickyBar.cta}
        </a>
      </div>
    </div>
  );
}

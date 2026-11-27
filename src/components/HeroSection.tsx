"use client";

import React from "react";
import { CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import { PRODUCT_CONFIG, formatEur } from "@/config/product";
import { useStore } from "@/context/StoreContext";

export function HeroSection() {
  const { selectedOffer, t } = useStore();
  const bottleWord =
    selectedOffer.bottles === 1
      ? t.offers.bottleSingular
      : t.offers.bottlePlural;

  return (
    <section
      id="hero"
      className="mx-auto max-w-6xl px-4 pb-10 pt-5 sm:px-6 sm:pt-10 lg:pb-14"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Left: Primary Hero Product Image */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-[#DCE5D7] bg-white shadow-sm">
            <img
              src={PRODUCT_CONFIG.images.hero}
              alt={t.hero.imageAlt}
              className="aspect-[4/5] w-full object-cover"
              loading="eager"
            />
          </div>
        </div>

        {/* Right: Clear Product Info, Selected Price, and Primary CTA */}
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D5B4C]">
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#1F2A24] sm:text-4xl lg:text-5xl">
            {t.hero.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#55635B] sm:text-lg">
            {t.hero.subtitle}
          </p>

          <ul className="mt-5 space-y-2.5">
            {t.hero.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm text-[#1F2A24]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3D5B4C]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-2xl border border-[#DCE5D7] bg-white p-5 shadow-xs">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#55635B]">
                  {t.hero.offerSelectorLabel}
                </div>
                <div className="mt-0.5 text-sm font-medium text-[#1F2A24]">
                  {PRODUCT_CONFIG.name} · {selectedOffer.bottles} {bottleWord} (
                  {selectedOffer.capsules} {t.offers.capsulesLabel})
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-[#3D5B4C]">
                  {formatEur(selectedOffer.priceEur)}
                </div>
                <div className="text-[11px] text-[#55635B]">
                  {formatEur(selectedOffer.pricePerBottleEur)}{" "}
                  {t.offers.perBottle}
                </div>
              </div>
            </div>

            <a
              id="hero-cta"
              href="#offer-selector"
              className="mt-4 flex w-full items-center justify-center rounded-xl bg-[#3D5B4C] px-5 py-4 text-center text-sm font-semibold tracking-wide text-white shadow-sm transition hover:bg-[#2E463A] focus:outline-none focus:ring-2 focus:ring-[#3D5B4C] focus:ring-offset-2"
            >
              {t.hero.cta}
            </a>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-[#55635B]">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-[#3D5B4C]" />
                {t.hero.codNote}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#3D5B4C]" />
                60 {t.offers.capsulesLabel} / {t.offers.bottleSingular}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { PRODUCT_CONFIG, formatEur } from "@/config/product";
import { useStore } from "@/context/StoreContext";
import { OfferCards } from "./OfferCards";

export function HeroSection() {
  const { selectedOffer, t } = useStore();

  const galleryImages = [
    PRODUCT_CONFIG.images.hero,
    PRODUCT_CONFIG.images.ingredientsDetail,
    PRODUCT_CONFIG.images.lifestyleMorning,
    PRODUCT_CONFIG.images.detail,
    PRODUCT_CONFIG.images.bundle3Bottles,
  ];

  const [activeImageIdx, setActiveImageIdx] = useState(0);

  return (
    <section
      id="hero"
      className="mx-auto max-w-6xl px-4 pb-10 pt-5 sm:px-6 sm:pt-8 lg:pb-14"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Left Column: Product Image & Interactive Thumbnails */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-[#DCE5D7] bg-white shadow-sm">
            <img
              src={galleryImages[activeImageIdx]}
              alt={t.hero.imageAlt}
              className="aspect-[4/5] w-full object-cover transition-opacity duration-200"
              loading="eager"
            />
          </div>

          {/* Interactive Thumbnails */}
          <div
            className="mt-3 grid grid-cols-5 gap-2"
            role="tablist"
            aria-label="Galería de imágenes del producto"
          >
            {galleryImages.map((src, idx) => (
              <button
                key={src}
                type="button"
                role="tab"
                aria-selected={activeImageIdx === idx}
                onClick={() => setActiveImageIdx(idx)}
                className={`overflow-hidden rounded-xl border-2 transition ${
                  activeImageIdx === idx
                    ? "border-[#3D5B4C] shadow-xs"
                    : "border-transparent opacity-65 hover:opacity-100"
                }`}
                aria-label={`${PRODUCT_CONFIG.name} vista ${idx + 1}`}
              >
                <img
                  src={src}
                  alt=""
                  className="aspect-square w-full object-cover"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Title, Description, Purchase Options, CTA, and Trust */}
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D5B4C]">
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-1.5 font-serif text-3xl font-semibold leading-tight text-[#1F2A24] sm:text-4xl lg:text-5xl">
            {t.hero.title}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[#55635B] sm:text-base">
            {t.hero.subtitle}
          </p>

          {/* Verified formula highlights */}
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-[#3D5B4C]">
            {t.hero.features.map((feature) => (
              <span
                key={feature}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#DCE5D7]/50 px-3 py-1 text-[#1F2A24]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#3D5B4C]" />
                {feature}
              </span>
            ))}
          </div>

          {/* Repositioned Purchase Options (CHOOSE YOUR FORMAT) */}
          <div
            id="offers"
            className="mt-6 rounded-2xl border border-[#DCE5D7] bg-[#DCE5D7]/25 p-4 sm:p-5"
          >
            <div id="offer-selector" className="mb-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#3D5B4C]">
                {t.hero.offerSelectorLabel}
              </h2>
              <p className="mt-0.5 text-xs text-[#55635B]">
                {t.hero.offerSelectorSubtitle}
              </p>
            </div>

            {/* Three selectable cards */}
            <OfferCards />

            {/* Main Order CTA Button */}
            <a
              id="hero-cta"
              href="#order-form"
              className="mt-4 flex w-full items-center justify-center rounded-xl bg-[#3D5B4C] px-5 py-4 text-center text-sm font-semibold tracking-wide text-white shadow-md transition hover:bg-[#2E463A] focus:outline-none focus:ring-2 focus:ring-[#3D5B4C] focus:ring-offset-2 active:scale-[0.99]"
            >
              {t.hero.cta} · {formatEur(selectedOffer.priceEur)}
            </a>

            {/* Compact Reassurance Row */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[#DCE5D7]/60 pt-3 text-xs text-[#55635B]">
              <span className="inline-flex items-center gap-1.5">
                <PackageCheck className="h-3.5 w-3.5 text-[#3D5B4C]" />
                {t.hero.reassurance.cod}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-[#3D5B4C]" />
                {t.hero.reassurance.country}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#3D5B4C]" />
                {t.hero.reassurance.payOnDelivery}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

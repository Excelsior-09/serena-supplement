"use client";

import React from "react";
import { Check } from "lucide-react";
import { PRODUCT_CONFIG, formatEur, type BundleOffer } from "@/config/product";
import { useStore } from "@/context/StoreContext";

export function OfferCards() {
  const { selectedOfferId, setSelectedOfferId, t, countryConfig } = useStore();
  const isPt = countryConfig.locale === "pt";

  const getOfferTitle = (offer: BundleOffer) => {
    if (offer.id === "single") return t.offers.singleTitle;
    if (offer.id === "double") return t.offers.doubleTitle;
    return t.offers.tripleTitle;
  };

  return (
    <div
      role="radiogroup"
      aria-label={t.hero.offerSelectorLabel}
      className="flex flex-col gap-2.5"
    >
      {PRODUCT_CONFIG.offers.map((offer) => {
        const isSelected = selectedOfferId === offer.id;
        const bottleWord =
          offer.bottles === 1
            ? t.offers.bottleSingular
            : t.offers.bottlePlural;

        return (
          <button
            key={offer.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => setSelectedOfferId(offer.id)}
            className={`relative flex w-full flex-col justify-between rounded-xl border p-3.5 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#3D5B4C] sm:p-4 ${
              isSelected
                ? "border-2 border-[#3D5B4C] bg-white shadow-sm ring-1 ring-[#3D5B4C]/10"
                : "border-[#DCE5D7] bg-white/75 hover:border-[#3D5B4C]/40 hover:bg-white"
            }`}
          >
            {/* Badges for Recommended and Best Value */}
            {offer.recommended && (
              <span className="absolute -top-2.5 right-4 rounded-full bg-[#3D5B4C] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-white shadow-xs">
                {t.offers.recommendedBadge}
              </span>
            )}
            {offer.bestValue && (
              <span className="absolute -top-2.5 right-4 rounded-full bg-[#D7B68A] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-[#1F2A24] shadow-xs">
                {t.offers.bestValueBadge}
              </span>
            )}

            <div className="flex w-full items-center justify-between gap-3">
              {/* Left: Radio indicator & title */}
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isSelected
                      ? "border-[#3D5B4C] bg-[#3D5B4C] text-white"
                      : "border-[#DCE5D7] bg-[#F6F0E7]"
                  }`}
                  aria-hidden="true"
                >
                  {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
                <div>
                  <div className="font-semibold text-sm text-[#1F2A24] sm:text-base">
                    {getOfferTitle(offer)}
                  </div>
                  <div className="text-xs text-[#55635B]">
                    {offer.bottles} {bottleWord} · {offer.capsules}{" "}
                    {t.offers.capsulesLabel}
                  </div>
                </div>
              </div>

              {/* Right: Prices */}
              <div className="text-right">
                <div className="flex items-baseline justify-end gap-1.5">
                  {offer.savingsEur > 0 && (
                    <span className="text-xs text-[#55635B] line-through">
                      {formatEur(offer.regularTotalEur)}
                    </span>
                  )}
                  <span className="text-lg font-bold text-[#3D5B4C] sm:text-xl">
                    {formatEur(offer.priceEur)}
                  </span>
                </div>
                <div className="text-[11px] text-[#55635B]">
                  {formatEur(offer.pricePerBottleEur)} {t.offers.perBottle}
                </div>
              </div>
            </div>

            {/* Savings footer row if applicable */}
            {offer.savingsEur > 0 && (
              <div className="mt-2.5 flex items-center justify-between border-t border-[#F6F0E7] pt-2 text-[11px] sm:text-xs">
                <span className="font-medium text-[#3D5B4C]">
                  {t.offers.savingsPrefix} {formatEur(offer.savingsEur)}
                </span>
                <span className="text-[#55635B]">
                  {isPt ? "Total habitual" : "Total habitual"}:{" "}
                  {formatEur(offer.regularTotalEur)}
                </span>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

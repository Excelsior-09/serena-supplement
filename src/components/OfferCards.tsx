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
    <div className="grid gap-4 md:grid-cols-3 md:items-stretch">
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
            onClick={() => setSelectedOfferId(offer.id)}
            aria-pressed={isSelected}
            className={`relative flex w-full flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#3D5B4C] sm:p-6 ${
              isSelected
                ? "border-2 border-[#3D5B4C] bg-white shadow-md"
                : "border-[#DCE5D7] bg-white/85 hover:border-[#3D5B4C]/60"
            }`}
          >
            {offer.recommended && (
              <span className="absolute -top-3 right-4 rounded-full bg-[#3D5B4C] px-3 py-0.5 text-[11px] font-semibold tracking-wide text-white">
                {t.offers.recommendedBadge}
              </span>
            )}

            <div className="flex w-full items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? "border-[#3D5B4C] bg-[#3D5B4C] text-white"
                        : "border-[#DCE5D7] bg-[#F6F0E7]"
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" />}
                  </span>
                  <span className="font-semibold text-[#1F2A24]">
                    {getOfferTitle(offer)}
                  </span>
                </div>
                <p className="mt-1 pl-7 text-xs text-[#55635B]">
                  {offer.bottles} {bottleWord} · {offer.capsules}{" "}
                  {t.offers.capsulesLabel}
                </p>
              </div>

              <div className="text-right">
                {offer.savingsEur > 0 && (
                  <div className="text-xs text-[#55635B] line-through">
                    {formatEur(offer.regularTotalEur)}
                  </div>
                )}
                <div className="text-xl font-bold text-[#3D5B4C]">
                  {formatEur(offer.priceEur)}
                </div>
                <div className="text-[11px] text-[#55635B]">
                  {formatEur(offer.pricePerBottleEur)} {t.offers.perBottle}
                </div>
              </div>
            </div>

            {offer.savingsEur > 0 && (
              <div className="mt-4 flex items-center justify-between border-t border-[#F6F0E7] pt-3 text-xs">
                <span className="font-medium text-[#3D5B4C]">
                  {t.offers.savingsPrefix} {formatEur(offer.savingsEur)}
                </span>
                <span className="text-[#55635B]">
                  {isPt ? "Preço habitual" : "Total habitual"}:{" "}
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

"use client";

import React from "react";
import { Globe } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function CountryModal() {
  const { hasSelectedCountry, setCountry, t } = useStore();

  if (hasSelectedCountry) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="country-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#DCE5D7] bg-[#F6F0E7] p-6 shadow-2xl sm:p-8">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#DCE5D7] text-[#3D5B4C]">
          <Globe className="h-5 w-5" />
        </div>
        <h2
          id="country-modal-title"
          className="font-serif text-2xl font-semibold text-[#1F2A24] sm:text-3xl"
        >
          {t.countryModal.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#55635B]">
          {t.countryModal.subtitle}
        </p>

        <div className="mt-6 grid gap-3">
          <button
            type="button"
            onClick={() => setCountry("ES")}
            className="flex w-full items-center gap-4 rounded-xl border border-[#DCE5D7] bg-white p-4 text-left transition hover:border-[#3D5B4C] hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3D5B4C]"
          >
            <span className="text-3xl" aria-hidden="true">
              🇪🇸
            </span>
            <div>
              <div className="font-semibold text-[#1F2A24]">
                {t.countryModal.spainLabel}
              </div>
              <div className="text-xs text-[#55635B]">
                {t.countryModal.spainSub}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setCountry("PT")}
            className="flex w-full items-center gap-4 rounded-xl border border-[#DCE5D7] bg-white p-4 text-left transition hover:border-[#3D5B4C] hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3D5B4C]"
          >
            <span className="text-3xl" aria-hidden="true">
              🇵🇹
            </span>
            <div>
              <div className="font-semibold text-[#1F2A24]">
                {t.countryModal.portugalLabel}
              </div>
              <div className="text-xs text-[#55635B]">
                {t.countryModal.portugalSub}
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

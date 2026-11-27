"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";

export function CookieBanner() {
  const { consent, setConsent, t } = useStore();

  if (consent !== null) return null;

  return (
    <div
      className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-2xl rounded-2xl border border-[#DCE5D7] bg-white p-4 shadow-xl sm:p-5"
      role="region"
      aria-label="Cookie consent"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-[#55635B]">
          {t.cookieBanner.message}{" "}
          <Link
            href="/privacy-policy"
            className="font-medium text-[#3D5B4C] underline underline-offset-2"
          >
            {t.cookieBanner.privacyLink}
          </Link>
        </p>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setConsent("essential")}
            className="rounded-lg border border-[#DCE5D7] bg-[#F6F0E7] px-3 py-2 text-xs font-medium text-[#1F2A24] transition hover:bg-[#DCE5D7]"
          >
            {t.cookieBanner.acceptEssential}
          </button>
          <button
            type="button"
            onClick={() => setConsent("analytics")}
            className="rounded-lg bg-[#3D5B4C] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#2E463A]"
          >
            {t.cookieBanner.acceptAnalytics}
          </button>
        </div>
      </div>
    </div>
  );
}

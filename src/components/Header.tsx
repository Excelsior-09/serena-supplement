"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { formatEur } from "@/config/product";
import { COUNTRIES, type CountryCode } from "@/lib/i18n";
import { useStore } from "@/context/StoreContext";

export function Header() {
  const { country, setCountry, selectedOffer, t } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const bottleLabel =
    selectedOffer.bottles === 1 ? t.header.bottle : t.header.bottles;

  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE5D7] bg-[#F6F0E7]/95 backdrop-blur-sm">
      {/* SECTION 1 — ANNOUNCEMENT BAR */}
      <div className="bg-[#3D5B4C] px-4 py-2 text-center text-xs font-medium tracking-wide text-white">
        {t.announcement.text}
      </div>

      {/* SECTION 2 — HEADER */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 focus:outline-none"
          aria-label={BRAND_CONFIG.name}
        >
          <img
            src={BRAND_CONFIG.logoPath}
            alt={BRAND_CONFIG.name}
            className="h-9 w-9 rounded-lg object-cover sm:h-10 sm:w-10"
          />
          <span className="font-serif text-xl font-semibold tracking-tight text-[#3D5B4C] sm:text-2xl">
            {BRAND_CONFIG.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-[#1F2A24] md:flex">
          <a href="/#formula" className="transition hover:text-[#3D5B4C]">
            {t.header.navFormula}
          </a>
          <a href="/#offer-selector" className="transition hover:text-[#3D5B4C]">
            {t.header.navOffers}
          </a>
          <a href="/#faq" className="transition hover:text-[#3D5B4C]">
            {t.header.navFaq}
          </a>
          <a
            href="/#order-form"
            className="rounded-full bg-[#3D5B4C] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#2E463A]"
          >
            {t.header.navOrder} · {selectedOffer.bottles} {bottleLabel} (
            {formatEur(selectedOffer.priceEur)})
          </a>
        </nav>

        {/* Country Selector & Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <div
            className="flex items-center rounded-full border border-[#DCE5D7] bg-white p-0.5 text-xs font-medium"
            role="group"
            aria-label="Country selector"
          >
            {(["ES", "PT"] as CountryCode[]).map((code) => {
              const active = country === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCountry(code)}
                  className={`flex items-center gap-1 rounded-full px-2.5 py-1 transition ${
                    active
                      ? "bg-[#3D5B4C] text-white"
                      : "text-[#55635B] hover:text-[#1F2A24]"
                  }`}
                  aria-pressed={active}
                >
                  <span aria-hidden="true">{COUNTRIES[code].flag}</span>
                  <span>{code}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE5D7] bg-white text-[#1F2A24] md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[#DCE5D7] bg-[#F6F0E7] px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-2 text-sm font-medium text-[#1F2A24]">
            <a
              href="/#formula"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-[#DCE5D7]/60"
            >
              {t.header.navFormula}
            </a>
            <a
              href="/#offer-selector"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-[#DCE5D7]/60"
            >
              {t.header.navOffers}
            </a>
            <a
              href="/#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-[#DCE5D7]/60"
            >
              {t.header.navFaq}
            </a>
            <a
              href="/#order-form"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 rounded-lg bg-[#3D5B4C] px-3 py-2.5 text-center font-semibold text-white"
            >
              {t.header.navOrder} · {selectedOffer.bottles} {bottleLabel} (
              {formatEur(selectedOffer.priceEur)})
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

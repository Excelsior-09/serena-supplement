"use client";

import React from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { COUNTRIES, type CountryCode } from "@/lib/i18n";
import { useStore } from "@/context/StoreContext";

export function Footer() {
  const { country, setCountry, t } = useStore();

  return (
    <footer className="border-t border-[#DCE5D7] bg-[#1F2A24] pb-20 text-[#F6F0E7] md:pb-12">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src={BRAND_CONFIG.logoPath}
                alt={BRAND_CONFIG.name}
                className="h-10 w-10 rounded-lg object-cover"
              />
              <span className="font-serif text-2xl font-semibold text-white">
                {BRAND_CONFIG.name}
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#DCE5D7]/80">
              {t.footer.tagline}
            </p>
            <p className="mt-3 text-sm text-[#DCE5D7]">
              {t.footer.contactLabel}:{" "}
              <a
                href={`mailto:${BRAND_CONFIG.email}`}
                className="underline underline-offset-2 hover:text-white"
              >
                {BRAND_CONFIG.email}
              </a>
            </p>

            {/* Country selector */}
            <div className="mt-5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#D7B68A]">
                {t.footer.countryLabel}
              </span>
              <div className="mt-2 inline-flex rounded-full border border-[#3D5B4C] bg-[#2E463A]/40 p-1 text-xs">
                {(["ES", "PT"] as CountryCode[]).map((code) => {
                  const active = country === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setCountry(code)}
                      className={`rounded-full px-3 py-1.5 font-medium transition ${
                        active
                          ? "bg-[#3D5B4C] text-white"
                          : "text-[#DCE5D7]/80 hover:text-white"
                      }`}
                    >
                      {COUNTRIES[code].flag} {COUNTRIES[code].nativeName}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Info links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D7B68A]">
              {t.footer.linksTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#DCE5D7]/85">
              <li>
                <Link href="/contact" className="hover:text-white">
                  {t.footer.links.contact}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white">
                  {t.footer.links.faq}
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-white">
                  {t.footer.links.shipping}
                </Link>
              </li>
              <li>
                <Link href="/return-policy" className="hover:text-white">
                  {t.footer.links.returns}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D7B68A]">
              {t.footer.legalTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#DCE5D7]/85">
              <li>
                <Link href="/privacy-policy" className="hover:text-white">
                  {t.footer.links.privacy}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  {t.footer.links.terms}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#3D5B4C]/50 pt-6 text-xs leading-relaxed text-[#DCE5D7]/70">
          <p>{t.footer.disclaimer}</p>
          <p className="mt-2">
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}

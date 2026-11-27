"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useStore } from "@/context/StoreContext";

interface LegalSection {
  heading: string;
  body: string[];
}

interface LegalPageShellProps {
  es: {
    title: string;
    subtitle: string;
    sections: LegalSection[];
  };
  pt: {
    title: string;
    subtitle: string;
    sections: LegalSection[];
  };
}

export function LegalPageShell({ es, pt }: LegalPageShellProps) {
  const { countryConfig, t } = useStore();
  const content = countryConfig.locale === "pt" ? pt : es;

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3D5B4C] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{t.thankYou.backHome}</span>
      </Link>

      <div className="mt-5 rounded-3xl border border-[#DCE5D7] bg-white p-6 shadow-xs sm:p-10">
        <h1 className="font-serif text-3xl font-semibold text-[#1F2A24] sm:text-4xl">
          {content.title}
        </h1>
        <p className="mt-2 text-sm text-[#55635B]">{content.subtitle}</p>

        <div className="mt-8 space-y-6">
          {content.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-serif text-xl font-semibold text-[#1F2A24]">
                {section.heading}
              </h2>
              <div className="mt-2 space-y-2 text-sm leading-relaxed text-[#55635B]">
                {section.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

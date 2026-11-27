"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  Headphones,
  Lock,
  MapPin,
  PackageCheck,
  RotateCcw,
} from "lucide-react";
import { PRODUCT_CONFIG, formatEur } from "@/config/product";
import { useStore } from "@/context/StoreContext";
import { OfferCards } from "./OfferCards";
import { CustomerExperiences } from "./CustomerExperiences";

export function ProductSections() {
  const { selectedOffer, t, countryConfig } = useStore();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const isPt = countryConfig.locale === "pt";

  const bottleWord =
    selectedOffer.bottles === 1
      ? t.offers.bottleSingular
      : t.offers.bottlePlural;

  const trustStripItems = isPt
    ? [
        { icon: PackageCheck, label: "Pagamento à cobrança" },
        { icon: Lock, label: "Informação clara do produto" },
        { icon: Headphones, label: "Apoio ao cliente" },
        { icon: MapPin, label: "Informação de entrega" },
        { icon: RotateCcw, label: "Política de devoluções" },
      ]
    : [
        { icon: PackageCheck, label: "Pago contra reembolso" },
        { icon: Lock, label: "Información clara del producto" },
        { icon: Headphones, label: "Atención al cliente" },
        { icon: MapPin, label: "Información de entrega" },
        { icon: RotateCcw, label: "Política de devoluciones" },
      ];

  const galleryItems = [
    {
      src: PRODUCT_CONFIG.images.bundle3Bottles,
      caption: isPt
        ? "Apresentação em pack de 3 frascos"
        : "Presentación en pack de 3 frascos",
    },
    {
      src: PRODUCT_CONFIG.images.detail,
      caption: isPt
        ? "Detalhe da embalagem e cápsulas"
        : "Detalle del envase y cápsulas",
    },
    {
      src: PRODUCT_CONFIG.images.storytelling,
      caption: isPt
        ? "Minimalismo e serenidade em cada detalhe"
        : "Minimalismo y calma en cada detalle",
    },
  ];

  return (
    <>
      {/* SINGLE MAIN OFFER SELECTOR */}
      <section
        id="offer-selector"
        className="border-y border-[#DCE5D7] bg-[#DCE5D7]/35 py-10 sm:py-14"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D5B4C]">
              {t.offers.sectionEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1F2A24] sm:text-4xl">
              {t.offers.sectionTitle}
            </h2>
            <p className="mt-2 text-sm text-[#55635B]">
              {t.offers.sectionSubtitle}
            </p>
          </div>
          <div className="mt-8">
            <OfferCards />
          </div>
          <div className="mt-6 text-center">
            <a
              href="#order-form"
              className="inline-flex items-center justify-center rounded-xl bg-[#3D5B4C] px-8 py-4 text-sm font-semibold tracking-wide text-white shadow-sm transition hover:bg-[#2E463A]"
            >
              {t.finalOffer.cta} · {formatEur(selectedOffer.priceEur)}
            </a>
          </div>
        </div>
      </section>

      {/* COMPACT COD REASSURANCE STRIP */}
      <section className="border-b border-[#DCE5D7] bg-white py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-4 sm:px-6">
          {trustStripItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-2 text-xs font-medium text-[#1F2A24] sm:text-sm"
              >
                <Icon className="h-4 w-4 shrink-0 text-[#3D5B4C]" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* THREE INGREDIENT EXPLANATION CARDS */}
      <section
        id="formula"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
      >
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#DCE5D7] bg-white">
              <img
                src={PRODUCT_CONFIG.images.ingredientsDetail}
                alt={t.ingredients.sectionTitle}
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D5B4C]">
              {t.ingredients.sectionEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1F2A24] sm:text-4xl">
              {t.ingredients.sectionTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#55635B]">
              {t.ingredients.sectionSubtitle}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {PRODUCT_CONFIG.ingredients.map((ing) => {
                const card = t.ingredients.cards[ing.id];
                return (
                  <article
                    key={ing.id}
                    className="rounded-2xl border border-[#DCE5D7] bg-white p-4 shadow-xs"
                  >
                    <span className="inline-block rounded-full bg-[#DCE5D7] px-2.5 py-0.5 text-xs font-semibold text-[#3D5B4C]">
                      {ing.amountPerCapsule}
                    </span>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-[#1F2A24]">
                      {card.name}
                    </h3>
                    <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-[#3D5B4C]">
                      {card.tagline}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#55635B]">
                      {card.description}
                    </p>
                  </article>
                );
              })}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#55635B]">
              {t.ingredients.verificationNote}
            </p>
          </div>
        </div>
      </section>

      {/* UNIQUE LIFESTYLE SECTION */}
      <section className="border-y border-[#DCE5D7] bg-[#DCE5D7]/35 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D5B4C]">
                {t.lifestyle.sectionEyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1F2A24] sm:text-4xl">
                {t.lifestyle.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#55635B]">
                {t.lifestyle.body1}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#55635B]">
                {t.lifestyle.body2}
              </p>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#DCE5D7] bg-white">
                <img
                  src={PRODUCT_CONFIG.images.lifestyleMorning}
                  alt={t.lifestyle.title}
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT DETAILS AND VERIFIED COMPOSITION */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D5B4C]">
              {t.details.sectionEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1F2A24]">
              {t.details.sectionTitle}
            </h2>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-[#DCE5D7] bg-[#F6F0E7] lg:col-span-5">
              <img
                src={PRODUCT_CONFIG.images.detail}
                alt={t.details.sectionTitle}
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 lg:col-span-7">
              <div className="divide-y divide-[#DCE5D7] rounded-2xl border border-[#DCE5D7] bg-[#F6F0E7]/50">
                {t.details.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#55635B]">
                      {row.label}
                    </span>
                    <span className="text-sm font-medium text-[#1F2A24]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#DCE5D7] bg-[#F6F0E7] p-4">
                  <h3 className="font-serif text-lg font-semibold text-[#1F2A24]">
                    {t.details.usageTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#55635B]">
                    {t.details.usageText}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#DCE5D7] bg-[#F6F0E7] p-4">
                  <h3 className="font-serif text-lg font-semibold text-[#1F2A24]">
                    {t.details.precautionsTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#55635B]">
                    {t.details.precautionsText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT GALLERY (NON-REPETITIVE) */}
      <section className="border-y border-[#DCE5D7] bg-[#DCE5D7]/25 py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D5B4C]">
              {t.gallery.sectionEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1F2A24]">
              {t.gallery.sectionTitle}
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {galleryItems.map((item) => (
              <figure
                key={item.src}
                className="overflow-hidden rounded-2xl border border-[#DCE5D7] bg-white"
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
                <figcaption className="px-4 py-3 text-xs font-medium text-[#55635B]">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCIAS SERENAVÍA */}
      <CustomerExperiences />

      {/* FAQ */}
      <section
        id="faq"
        className="border-t border-[#DCE5D7] bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D5B4C]">
              {t.faq.sectionEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1F2A24]">
              {t.faq.sectionTitle}
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-[#DCE5D7] bg-[#F6F0E7]/45"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-[#1F2A24]"
                  >
                    <span className="text-sm sm:text-base">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#3D5B4C] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#DCE5D7] px-5 py-4 text-sm leading-relaxed text-[#55635B]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL COMPACT PURCHASE REMINDER (NO DUPLICATE OFFER SELECTOR) */}
      <section className="border-t border-[#DCE5D7] bg-[#DCE5D7]/35 py-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3D5B4C]">
              {t.hero.offerSelectorLabel}
            </p>
            <p className="mt-0.5 font-serif text-xl font-semibold text-[#1F2A24]">
              {PRODUCT_CONFIG.name} · {selectedOffer.bottles} {bottleWord} (
              {selectedOffer.capsules} {t.offers.capsulesLabel}) —{" "}
              <span className="text-[#3D5B4C]">
                {formatEur(selectedOffer.priceEur)}
              </span>
            </p>
          </div>
          <a
            href="#order-form"
            className="shrink-0 rounded-xl bg-[#3D5B4C] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2E463A]"
          >
            {t.finalOffer.cta}
          </a>
        </div>
      </section>
    </>
  );
}

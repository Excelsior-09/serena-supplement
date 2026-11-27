"use client";

import React from "react";
import { PRODUCT_CONFIG } from "@/config/product";
import { useStore } from "@/context/StoreContext";

export interface CustomerReview {
  id: string;
  authorName: string;
  city: string;
  rating: number;
  comment: string;
  date: string;
}

interface CustomerExperiencesProps {
  /** Only pass genuine verified customer reviews once collected with permission. */
  reviews?: CustomerReview[];
}

export function CustomerExperiences({
  reviews = [],
}: CustomerExperiencesProps) {
  const { countryConfig } = useStore();
  const isPt = countryConfig.locale === "pt";

  const illustrativeScenes = [
    {
      src: PRODUCT_CONFIG.images.illustrativeCustomer1,
      alt: isPt
        ? "Cena ilustrativa de rotina matinal com Cortisol Balance na cozinha"
        : "Escena ilustrativa de rutina matinal con Cortisol Balance en la cocina",
      caption: isPt
        ? "Uma rotina pessoal de bem-estar"
        : "Una rutina personal de bienestar",
      sub: isPt
        ? "Descobre como integrar a SerenaVía no teu dia a dia"
        : "Descubre cómo integrar SerenaVía en tu día a día",
    },
    {
      src: PRODUCT_CONFIG.images.illustrativeCustomer2,
      alt: isPt
        ? "Cena ilustrativa de leitura tranquila com Cortisol Balance"
        : "Escena ilustrativa de lectura tranquila con Cortisol Balance",
      caption: isPt ? "Um momento para ti" : "Un momento para ti",
      sub: isPt
        ? "Rotina diária simples e transparente"
        : "Rutina diaria sencilla y transparente",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D5B4C]">
          SERENAVÍA
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1F2A24]">
          Experiencias SerenaVía
        </h2>
      </div>

      {reviews.length > 0 ? (
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl border border-[#DCE5D7] bg-white p-5"
            >
              <div className="text-sm font-semibold text-[#1F2A24]">
                {review.authorName} · {review.city}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#55635B]">
                {review.comment}
              </p>
              <div className="mt-3 text-xs text-[#55635B]">{review.date}</div>
            </article>
          ))}
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {illustrativeScenes.map((scene) => (
              <figure
                key={scene.src}
                className="overflow-hidden rounded-3xl border border-[#DCE5D7] bg-white"
              >
                <div className="relative">
                  <img
                    src={scene.src}
                    alt={scene.alt}
                    className="aspect-[4/5] w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#1F2A24]/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
                    {isPt ? "Imagem ilustrativa" : "Imagen ilustrativa"}
                  </span>
                </div>
                <figcaption className="p-5">
                  <div className="font-serif text-xl font-semibold text-[#1F2A24]">
                    {scene.caption}
                  </div>
                  <p className="mt-1 text-sm text-[#55635B]">{scene.sub}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-center text-xs text-[#55635B]">
            {isPt
              ? "As imagens apresentadas são ilustrativas. Ainda não existem avaliações verificadas publicadas para este lançamento."
              : "Las imágenes mostradas son ilustrativas. Todavía no hay reseñas verificadas publicadas para este lanzamiento."}
          </p>
        </>
      )}
    </section>
  );
}

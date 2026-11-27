"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";
import { LegalPageShell } from "@/components/LegalPageShell";

export default function FaqPage() {
  const { t } = useStore();
  const sections = t.faq.items.map((item) => ({
    heading: item.q,
    body: [item.a],
  }));

  return (
    <LegalPageShell
      es={{
        title: t.faq.sectionTitle,
        subtitle: "Preguntas frecuentes sobre Cortisol Balance y pedidos contra reembolso.",
        sections,
      }}
      pt={{
        title: t.faq.sectionTitle,
        subtitle: "Perguntas frequentes sobre Cortisol Balance e encomendas à cobrança.",
        sections,
      }}
    />
  );
}

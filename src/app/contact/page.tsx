"use client";

import React from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { LegalPageShell } from "@/components/LegalPageShell";

export default function ContactPage() {
  return (
    <LegalPageShell
      es={{
        title: "Contacto",
        subtitle: `Atención al cliente de ${BRAND_CONFIG.name} (${BRAND_CONFIG.company}).`,
        sections: [
          {
            heading: "Correo electrónico de soporte",
            body: [
              `Para consultas sobre pedidos, modificaciones, cancelaciones o información del producto, escríbenos a: ${BRAND_CONFIG.email}`,
              `Horario de atención: ${BRAND_CONFIG.legalPlaceholders.supportHours}`,
            ],
          },
          {
            heading: "Datos de la empresa",
            body: [
              `Operador: ${BRAND_CONFIG.company}`,
              `Dirección legal: ${BRAND_CONFIG.legalPlaceholders.legalAddress}`,
            ],
          },
        ],
      }}
      pt={{
        title: "Contacto",
        subtitle: `Apoio ao cliente da ${BRAND_CONFIG.name} (${BRAND_CONFIG.company}).`,
        sections: [
          {
            heading: "Email de apoio ao cliente",
            body: [
              `Para dúvidas sobre encomendas, alterações, cancelamentos ou informação do produto, escreve para: ${BRAND_CONFIG.email}`,
              `Horário de atendimento: ${BRAND_CONFIG.legalPlaceholders.supportHours}`,
            ],
          },
          {
            heading: "Dados da empresa",
            body: [
              `Operador: ${BRAND_CONFIG.company}`,
              `Morada legal: ${BRAND_CONFIG.legalPlaceholders.legalAddress}`,
            ],
          },
        ],
      }}
    />
  );
}

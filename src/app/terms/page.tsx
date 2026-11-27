"use client";

import React from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { LegalPageShell } from "@/components/LegalPageShell";

export default function TermsPage() {
  return (
    <LegalPageShell
      es={{
        title: "Términos y Condiciones",
        subtitle: `Operado por ${BRAND_CONFIG.company} (${BRAND_CONFIG.name}). Sujeto a revisión legal para España y Portugal antes del lanzamiento.`,
        sections: [
          {
            heading: "1. Identificación del titular",
            body: [
              `Empresa: ${BRAND_CONFIG.company}`,
              `Marca comercial: ${BRAND_CONFIG.name}`,
              `Registro mercantil: ${BRAND_CONFIG.legalPlaceholders.companyRegistrationNumber}`,
              `Dirección legal: ${BRAND_CONFIG.legalPlaceholders.legalAddress}`,
              `Contacto: ${BRAND_CONFIG.email}`,
            ],
          },
          {
            heading: "2. Naturaleza del producto",
            body: [
              "Cortisol Balance es un complemento alimenticio, no un medicamento. No sustituye una dieta variada ni un estilo de vida saludable.",
            ],
          },
          {
            heading: "3. Precios y pago contra reembolso",
            body: [
              "Todos los precios se muestran en euros (€): 1 frasco por €39,99; 2 frascos por €59,99; 3 frascos por €74,99.",
              "El pago se realiza contra reembolso al recibir el pedido. Todo pedido queda inicialmente en estado Pendiente de Confirmación hasta su validación operativa.",
            ],
          },
        ],
      }}
      pt={{
        title: "Termos e Condições",
        subtitle: `Operado por ${BRAND_CONFIG.company} (${BRAND_CONFIG.name}). Sujeito a revisão legal para Espanha e Portugal antes do lançamento.`,
        sections: [
          {
            heading: "1. Identificação do titular",
            body: [
              `Empresa: ${BRAND_CONFIG.company}`,
              `Marca comercial: ${BRAND_CONFIG.name}`,
              `Registo comercial: ${BRAND_CONFIG.legalPlaceholders.companyRegistrationNumber}`,
              `Morada legal: ${BRAND_CONFIG.legalPlaceholders.legalAddress}`,
              `Contacto: ${BRAND_CONFIG.email}`,
            ],
          },
          {
            heading: "2. Natureza do produto",
            body: [
              "Cortisol Balance é um suplemento alimentar, não um medicamento. Não substitui uma alimentação variada nem um estilo de vida saudável.",
            ],
          },
          {
            heading: "3. Preços e pagamento à cobrança",
            body: [
              "Todos os preços são apresentados em euros (€): 1 frasco por €39,99; 2 frascos por €59,99; 3 frascos por €74,99.",
              "O pagamento é efetuado à cobrança no ato da entrega. Todas as encomendas ficam inicialmente Pendentes de Confirmação até validação operacional.",
            ],
          },
        ],
      }}
    />
  );
}

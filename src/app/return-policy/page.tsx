"use client";

import React from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { LegalPageShell } from "@/components/LegalPageShell";

export default function ReturnPolicyPage() {
  return (
    <LegalPageShell
      es={{
        title: "Política de Devoluciones y Reembolsos",
        subtitle: `Condiciones de cancelación y devolución de ${BRAND_CONFIG.name} (${BRAND_CONFIG.company}).`,
        sections: [
          {
            heading: "1. Cancelación antes del envío",
            body: [
              `Si tu pedido aún no ha sido expedido, puedes solicitar la cancelación sin coste escribiendo a ${BRAND_CONFIG.email} con tu referencia de pedido.`,
            ],
          },
          {
            heading: "2. Devoluciones de complementos alimenticios",
            body: [
              "Por motivos de higiene y seguridad alimentaria, los frascos cuyo precinto de seguridad haya sido abierto o manipulado no pueden aceptarse para devolución, salvo defecto o daño en el transporte.",
              `Dirección de devoluciones: ${BRAND_CONFIG.legalPlaceholders.returnAddress}`,
            ],
          },
          {
            heading: "3. Cómo solicitar un reembolso",
            body: [
              `Escríbenos a ${BRAND_CONFIG.email} indicando tu número de pedido y el motivo de la solicitud para recibir instrucciones.`,
            ],
          },
        ],
      }}
      pt={{
        title: "Política de Devoluções e Reembolsos",
        subtitle: `Condições de cancelamento e devolução da ${BRAND_CONFIG.name} (${BRAND_CONFIG.company}).`,
        sections: [
          {
            heading: "1. Cancelamento antes da expedição",
            body: [
              `Se a tua encomenda ainda não tiver sido expedida, podes pedir o cancelamento sem custos escrevendo para ${BRAND_CONFIG.email} com a tua referência.`,
            ],
          },
          {
            heading: "2. Devoluções de suplementos alimentares",
            body: [
              "Por motivos de higiene e segurança alimentar, frascos cujo selo de segurança tenha sido aberto ou violado não podem ser devolvidos, salvo defeito ou dano no transporte.",
              `Morada de devoluções: ${BRAND_CONFIG.legalPlaceholders.returnAddress}`,
            ],
          },
          {
            heading: "3. Como solicitar um reembolso",
            body: [
              `Escreve-nos para ${BRAND_CONFIG.email} com o número da encomenda e o motivo do pedido para receberes instruções.`,
            ],
          },
        ],
      }}
    />
  );
}

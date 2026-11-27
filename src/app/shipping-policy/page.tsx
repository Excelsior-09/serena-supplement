"use client";

import React from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { LegalPageShell } from "@/components/LegalPageShell";

export default function ShippingPolicyPage() {
  return (
    <LegalPageShell
      es={{
        title: "Política de Envíos y Entregas",
        subtitle: `Información operativa de envíos para España y Portugal (${BRAND_CONFIG.company}).`,
        sections: [
          {
            heading: "1. Zonas de entrega",
            body: [
              "Realizamos envíos con pago contra reembolso a direcciones válidas en España y Portugal.",
            ],
          },
          {
            heading: "2. Origen y plazos de entrega",
            body: [
              `Dirección de almacén / expedición: ${BRAND_CONFIG.legalPlaceholders.warehouseAddress}`,
              `Plazo estimado España: ${BRAND_CONFIG.legalPlaceholders.deliveryTimeEstimateEs}`,
              `Plazo estimado Portugal: ${BRAND_CONFIG.legalPlaceholders.deliveryTimeEstimatePt}`,
              "Los plazos exactos y las tarifas de envío aplicables se confirmarán antes de la expedición final.",
            ],
          },
          {
            heading: "3. Confirmación del pedido",
            body: [
              "Todos los pedidos entran en estado Pendiente de Confirmación. No se marca ningún pedido como enviado hasta su confirmación logística.",
            ],
          },
        ],
      }}
      pt={{
        title: "Política de Envios e Entregas",
        subtitle: `Informação operacional de envios para Espanha e Portugal (${BRAND_CONFIG.company}).`,
        sections: [
          {
            heading: "1. Zonas de entrega",
            body: [
              "Realizamos envios com pagamento à cobrança para moradas válidas em Espanha e Portugal.",
            ],
          },
          {
            heading: "2. Origem e prazos de entrega",
            body: [
              `Morada de armazém / expedição: ${BRAND_CONFIG.legalPlaceholders.warehouseAddress}`,
              `Prazo estimado Espanha: ${BRAND_CONFIG.legalPlaceholders.deliveryTimeEstimateEs}`,
              `Prazo estimado Portugal: ${BRAND_CONFIG.legalPlaceholders.deliveryTimeEstimatePt}`,
              "Os prazos exatos e eventuais custos de envio serão confirmados antes da expedição final.",
            ],
          },
          {
            heading: "3. Confirmação da encomenda",
            body: [
              "Todas as encomendas ficam inicialmente Pendentes de Confirmação. Nenhuma encomenda é marcada como expedida antes da validação logística.",
            ],
          },
        ],
      }}
    />
  );
}

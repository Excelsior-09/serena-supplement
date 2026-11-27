"use client";

import React from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { LegalPageShell } from "@/components/LegalPageShell";

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      es={{
        title: "Política de Privacidad",
        subtitle: `Operador: ${BRAND_CONFIG.company} (${BRAND_CONFIG.name}) · Contacto: ${BRAND_CONFIG.email}. Documento sujeto a revisión legal antes del lanzamiento en España y Portugal.`,
        sections: [
          {
            heading: "1. Responsable del tratamiento",
            body: [
              `Titular: ${BRAND_CONFIG.company} (${BRAND_CONFIG.name})`,
              `Número de registro mercantil: ${BRAND_CONFIG.legalPlaceholders.companyRegistrationNumber}`,
              `Domicilio legal: ${BRAND_CONFIG.legalPlaceholders.legalAddress}`,
              `Correo de contacto: ${BRAND_CONFIG.email}`,
            ],
          },
          {
            heading: "2. Datos que recopilamos",
            body: [
              "Aplicamos el principio de minimización de datos: solo solicitamos nombre completo, teléfono, dirección de entrega, ciudad y código postal (y correo electrónico opcional) para gestionar tu pedido contra reembolso.",
              "No solicitamos ni almacenamos datos de tarjetas bancarias ni información financiera de pago.",
            ],
          },
          {
            heading: "3. Finalidad y cookies",
            body: [
              "Tus datos se utilizan exclusivamente para validar, confirmar, preparar y entregar tu pedido contra reembolso, así como para atender solicitudes de soporte.",
              "Utilizamos cookies esenciales para recordar tu país y tu selección de pack. Las cookies analíticas solo se activan si otorgas tu consentimiento explícito en el banner de privacidad.",
            ],
          },
          {
            heading: "4. Tus derechos",
            body: [
              `Puedes solicitar el acceso, rectificación o eliminación de tus datos escribiendo a ${BRAND_CONFIG.email}.`,
            ],
          },
        ],
      }}
      pt={{
        title: "Política de Privacidade",
        subtitle: `Operador: ${BRAND_CONFIG.company} (${BRAND_CONFIG.name}) · Contacto: ${BRAND_CONFIG.email}. Documento sujeito a revisão legal antes do lançamento em Espanha e Portugal.`,
        sections: [
          {
            heading: "1. Responsável pelo tratamento",
            body: [
              `Entidade: ${BRAND_CONFIG.company} (${BRAND_CONFIG.name})`,
              `Número de registo comercial: ${BRAND_CONFIG.legalPlaceholders.companyRegistrationNumber}`,
              `Morada legal: ${BRAND_CONFIG.legalPlaceholders.legalAddress}`,
              `Email de contacto: ${BRAND_CONFIG.email}`,
            ],
          },
          {
            heading: "2. Dados recolhidos",
            body: [
              "Aplicamos o princípio da minimização de dados: recolhemos apenas nome completo, telefone, morada de entrega, cidade e código postal (e email opcional) para gerir a tua encomenda à cobrança.",
              "Não solicitamos nem armazenamos dados de cartões bancários.",
            ],
          },
          {
            heading: "3. Finalidade e cookies",
            body: [
              "Os teus dados são utilizados exclusivamente para validar, confirmar, preparar e entregar a tua encomenda à cobrança, bem como para apoio ao cliente.",
              "Utilizamos cookies essenciais para guardar o teu país e pack selecionado. Os cookies analíticos só são ativados mediante consentimento explícito.",
            ],
          },
          {
            heading: "4. Os teus direitos",
            body: [
              `Podes solicitar o acesso, retificação ou eliminação dos teus dados escrevendo para ${BRAND_CONFIG.email}.`,
            ],
          },
        ],
      }}
    />
  );
}

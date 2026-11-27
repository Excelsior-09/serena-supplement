export type CountryCode = "ES" | "PT";
export type Locale = "es" | "pt";

export interface CountryConfig {
  code: CountryCode;
  locale: Locale;
  flag: string;
  name: string;
  nativeName: string;
  phonePrefix: string;
  phonePlaceholder: string;
  postalCodePlaceholder: string;
  postalCodeHint: string;
  cityPlaceholder: string;
  addressPlaceholder: string;
}

export const COUNTRIES: Record<CountryCode, CountryConfig> = {
  ES: {
    code: "ES",
    locale: "es",
    flag: "🇪🇸",
    name: "Spain",
    nativeName: "España",
    phonePrefix: "+34",
    phonePlaceholder: "612 345 678",
    postalCodePlaceholder: "28001",
    postalCodeHint: "5 dígitos (ej. 28001)",
    cityPlaceholder: "Madrid",
    addressPlaceholder: "Calle Gran Vía, 12, 3º B",
  },
  PT: {
    code: "PT",
    locale: "pt",
    flag: "🇵🇹",
    name: "Portugal",
    nativeName: "Portugal",
    phonePrefix: "+351",
    phonePlaceholder: "912 345 678",
    postalCodePlaceholder: "1100-148",
    postalCodeHint: "Formato 1234-567",
    cityPlaceholder: "Lisboa",
    addressPlaceholder: "Avenida da Liberdade, 45, 2º Esq.",
  },
};

export interface Translations {
  countryModal: {
    title: string;
    subtitle: string;
    spainLabel: string;
    spainSub: string;
    portugalLabel: string;
    portugalSub: string;
  };
  announcement: {
    text: string;
  };
  header: {
    navFormula: string;
    navOffers: string;
    navFaq: string;
    navOrder: string;
    selectedSummary: string;
    bottle: string;
    bottles: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    features: string[];
    priceLabel: string;
    offerSelectorLabel: string;
    offerSelectorSubtitle: string;
    cta: string;
    codNote: string;
    imageAlt: string;
    reassurance: {
      cod: string;
      country: string;
      payOnDelivery: string;
    };
  };
  offers: {
    sectionEyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    recommendedBadge: string;
    bestValueBadge: string;
    bottleSingular: string;
    bottlePlural: string;
    capsulesLabel: string;
    perBottle: string;
    savingsPrefix: string;
    discountSuffix: string;
    selectedLabel: string;
    selectLabel: string;
    singleTitle: string;
    doubleTitle: string;
    tripleTitle: string;
  };
  trust: {
    sectionTitle: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  ingredients: {
    sectionEyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    verificationNote: string;
    perCapsule: string;
    cards: {
      magnesium: {
        name: string;
        tagline: string;
        description: string;
      };
      theanine: {
        name: string;
        tagline: string;
        description: string;
      };
      ashwagandha: {
        name: string;
        tagline: string;
        description: string;
      };
    };
  };
  formula: {
    sectionEyebrow: string;
    title: string;
    paragraph1: string;
    paragraph2: string;
    bullets: [string, string, string];
  };
  details: {
    sectionEyebrow: string;
    sectionTitle: string;
    rows: Array<{
      label: string;
      value: string;
    }>;
    precautionsTitle: string;
    precautionsText: string;
    usageTitle: string;
    usageText: string;
  };
  lifestyle: {
    sectionEyebrow: string;
    title: string;
    body1: string;
    body2: string;
  };
  gallery: {
    sectionEyebrow: string;
    sectionTitle: string;
    captions: [string, string, string, string, string, string];
  };
  reviews: {
    sectionEyebrow: string;
    sectionTitle: string;
    emptyNotice: string;
  };
  faq: {
    sectionEyebrow: string;
    sectionTitle: string;
    items: Array<{
      q: string;
      a: string;
    }>;
  };
  finalOffer: {
    sectionEyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
  };
  orderForm: {
    sectionEyebrow: string;
    title: string;
    subtitle: string;
    summaryTitle: string;
    productLabel: string;
    bundleLabel: string;
    quantityLabel: string;
    shippingLabel: string;
    shippingValue: string;
    totalLabel: string;
    paymentMethodLabel: string;
    paymentMethodValue: string;
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      phone: string;
      address: string;
      city: string;
      postalCode: string;
      email: string;
      emailPlaceholder: string;
      emailOptional: string;
    };
    privacyConsent: string;
    submitButton: string;
    submittingButton: string;
    codReassurance: string;
    errors: {
      required: string;
      invalidPhone: string;
      invalidPostalCode: string;
      invalidEmail: string;
      consentRequired: string;
      duplicateOrder: string;
      genericServer: string;
    };
  };
  stickyBar: {
    cta: string;
  };
  thankYou: {
    eyebrow: string;
    title: string;
    subtitle: string;
    orderIdLabel: string;
    statusLabel: string;
    statusPending: string;
    summaryTitle: string;
    customerTitle: string;
    nextStepsTitle: string;
    nextSteps: [string, string, string];
    backHome: string;
    contactSupport: string;
  };
  footer: {
    tagline: string;
    contactLabel: string;
    countryLabel: string;
    linksTitle: string;
    legalTitle: string;
    links: {
      privacy: string;
      terms: string;
      shipping: string;
      returns: string;
      contact: string;
      faq: string;
    };
    disclaimer: string;
    copyright: string;
  };
  cookieBanner: {
    message: string;
    acceptEssential: string;
    acceptAnalytics: string;
    privacyLink: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  es: {
    countryModal: {
      title: "Where are you visiting from?",
      subtitle: "Selecciona tu país para ver el idioma, la validación postal y el envío contra reembolso correspondientes.",
      spainLabel: "Spain",
      spainSub: "Español · EUR (€) · Pago contra reembolso",
      portugalLabel: "Portugal",
      portugalSub: "Português · EUR (€) · Pagamento à cobrança",
    },
    announcement: {
      text: "España: Pago contra reembolso disponible · Paga en efectivo al recibir tu pedido",
    },
    header: {
      navFormula: "Fórmula",
      navOffers: "Packs",
      navFaq: "Preguntas",
      navOrder: "Pedir",
      selectedSummary: "Seleccionado",
      bottle: "frasco",
      bottles: "frascos",
    },
    hero: {
      eyebrow: "SERENAVÍA · COMPLEMENTO ALIMENTICIO",
      title: "Tres ingredientes. Una rutina de bienestar más sencilla.",
      subtitle:
        "Descubre Cortisol Balance de SerenaVía, con magnesio glicinato, L-teanina y ashwagandha.",
      features: [
        "60 cápsulas por frasco · Formato cómodo para el día a día",
        "Magnesio glicinato (200 mg), L-teanina (150 mg) y ashwagandha (150 mg)",
      ],
      priceLabel: "Pack seleccionado",
      offerSelectorLabel: "ELIGE TU FORMATO",
      offerSelectorSubtitle:
        "Todos los precios incluyen IVA aplicable según configuración comercial y se abonan en euros al recibir el pedido.",
      cta: "CONTINUAR AL FORMULARIO DE PEDIDO",
      codNote: "Pagas únicamente al recibir tu pedido en casa. Sin pago online.",
      imageAlt: "Frasco de Cortisol Balance de SerenaVía sobre piedra natural",
      reassurance: {
        cod: "Pago contra reembolso",
        country: "Envío en España",
        payOnDelivery: "Pago al recibir tu pedido",
      },
    },
    offers: {
      sectionEyebrow: "ELIGE TU FORMATO",
      sectionTitle: "Opciones de compra",
      sectionSubtitle: "Todos los precios incluyen IVA aplicable según configuración comercial y se abonan en euros al recibir el pedido.",
      recommendedBadge: "Recomendado",
      bestValueBadge: "Mejor valor",
      bottleSingular: "frasco",
      bottlePlural: "frascos",
      capsulesLabel: "cápsulas",
      perBottle: "por frasco",
      savingsPrefix: "Ahorras",
      discountSuffix: "dto.",
      selectedLabel: "Seleccionado",
      selectLabel: "Seleccionar",
      singleTitle: "1 Frasco — Inicio",
      doubleTitle: "2 Frascos — Rutina continua",
      tripleTitle: "3 Frascos — Pack ahorro",
    },
    trust: {
      sectionTitle: "Compra con tranquilidad en España",
      items: [
        {
          title: "Pago contra reembolso",
          description: "No necesitas introducir tarjeta bancaria. Abonas el importe en efectivo al repartidor cuando recibes el paquete.",
        },
        {
          title: "Gestión segura de tus datos",
          description: "Solo solicitamos los datos necesarios para preparar y entregar tu pedido. Nunca almacenamos datos de tarjetas.",
        },
        {
          title: "Confirmación y soporte",
          description: "Cada pedido queda registrado en estado pendiente de confirmación. Atención al cliente en admin@toumitrading.org.",
        },
        {
          title: "Entrega a domicilio en España",
          description: "Validamos tu código postal y teléfono antes del envío para evitar incidencias en la entrega.",
        },
      ],
    },
    ingredients: {
      sectionEyebrow: "COMPOSICIÓN TRANSPARENTE",
      sectionTitle: "Tres ingredientes seleccionados",
      sectionSubtitle:
        "Cortisol Balance reúne tres ingredientes habituales en complementos alimenticios pensados para adultos con un estilo de vida equilibrado.",
      verificationNote:
        "Nota: Las cantidades indicadas corresponden a la especificación del proveedor y están pendientes de verificación final frente a la etiqueta oficial antes de su comercialización definitiva.",
      perCapsule: "por cápsula (dato del proveedor)",
      cards: {
        magnesium: {
          name: "Magnesio Glicinato",
          tagline: "Forma quelada de magnesio",
          description:
            "El magnesio es un mineral esencial presente en la dieta diaria. En formato bisglicinato/glicinato se combina con el aminoácido glicina para facilitar su incorporación en un complemento en cápsulas.",
        },
        theanine: {
          name: "L-Teanina",
          tagline: "Aminoácido presente en el té",
          description:
            "La L-teanina es un aminoácido natural que se encuentra principalmente en las hojas del té verde y se utiliza habitualmente en fórmulas orientadas al bienestar cotidiano.",
        },
        ashwagandha: {
          name: "Ashwagandha",
          tagline: "Extracto botánico tradicional",
          description:
            "Withania somnifera es una planta utilizada tradicionalmente en rutinas de bienestar. Se integra en esta fórmula junto con magnesio y L-teanina en dosis definidas por el fabricante.",
        },
      },
    },
    formula: {
      sectionEyebrow: "NUESTRA FILOSOFÍA",
      title: "Una fórmula. Tres ingredientes.",
      paragraph1:
        "En lugar de mezclas interminables difíciles de entender, Cortisol Balance apuesta por la claridad: magnesio glicinato, L-teanina y ashwagandha reunidos en un único complemento alimenticio en cápsulas.",
      paragraph2:
        "Está pensado para personas adultas que desean incorporar un complemento nutricional sencillo dentro de una alimentación variada y hábitos de vida equilibrados.",
      bullets: [
        "Composición directa con tres ingredientes principales",
        "60 cápsulas por frasco para una rutina práctica",
        "Información clara y sin promesas médicas infundadas",
      ],
    },
    details: {
      sectionEyebrow: "FICHA DEL PRODUCTO",
      sectionTitle: "Detalles y especificaciones",
      rows: [
        { label: "Nombre del producto", value: "Cortisol Balance (SerenaVía)" },
        { label: "Tipo de producto", value: "Complemento alimenticio" },
        { label: "Presentación", value: "Frasco con 60 cápsulas" },
        {
          label: "Ingredientes por cápsula (según proveedor)",
          value: "Magnesio Glicinato 200 mg · L-Teanina 150 mg · Ashwagandha 150 mg",
        },
        { label: "Empresa operadora", value: "Toumi Trading" },
      ],
      precautionsTitle: "Precauciones generales",
      precautionsText:
        "Los complementos alimenticios no deben utilizarse como sustitutos de una dieta variada y equilibrada ni de un modo de vida sano. Mantener fuera del alcance de los niños más pequeños. Destinado exclusivamente a adultos. En caso de embarazo, lactancia, toma de medicación o condición médica previa, consulta con un profesional sanitario antes de usar cualquier complemento.",
      usageTitle: "Modo de empleo",
      usageText:
        "Las instrucciones de dosificación definitivas se publicarán tras la verificación final de la etiqueta oficial del producto.",
    },
    lifestyle: {
      sectionEyebrow: "BIENESTAR COTIDIANO",
      title: "Diseñado para encajar en tu día a día",
      body1:
        "Una rutina constante no tiene por qué ser complicada. Tener tus cápsulas junto a tu mesa de desayuno o tu espacio habitual facilita mantener la regularidad sin añadir fricción.",
      body2:
        "SerenaVía acompaña hábitos saludables como una alimentación equilibrada, pausas conscientes y organización diaria.",
    },
    gallery: {
      sectionEyebrow: "GALERÍA DEL PRODUCTO",
      sectionTitle: "Cortisol Balance al detalle",
      captions: [
        "Presentación principal de 60 cápsulas",
        "Ingredientes de origen vegetal y mineral",
        "Integración sencilla en la rutina diaria",
        "Formato en cápsulas fáciles de tomar",
        "Pack ahorro de tres frascos",
        "Minimalismo y calma en cada detalle",
      ],
    },
    reviews: {
      sectionEyebrow: "TRANSPARENCIA",
      sectionTitle: "Opiniones de clientes",
      emptyNotice:
        "Todavía no hay reseñas verificadas publicadas para este lanzamiento. En SerenaVía solo mostraremos valoraciones reales de clientes que hayan recibido su pedido.",
    },
    faq: {
      sectionEyebrow: "PREGUNTAS FRECUENTES",
      sectionTitle: "Resolvemos tus dudas",
      items: [
        {
          q: "¿Qué es Cortisol Balance?",
          a: "Es un complemento alimenticio de SerenaVía que combina magnesio glicinato, L-teanina y ashwagandha en cápsulas, pensado para adultos que desean complementar su rutina diaria de bienestar.",
        },
        {
          q: "¿Qué ingredientes contiene?",
          a: "Según la ficha facilitada por el proveedor, cada cápsula contiene magnesio glicinato (200 mg), L-teanina (150 mg) y ashwagandha (150 mg). Estos valores están sujetos a verificación final con la etiqueta oficial antes del envío definitivo.",
        },
        {
          q: "¿Cuántas cápsulas incluye cada frasco?",
          a: "Cada frasco contiene 60 cápsulas.",
        },
        {
          q: "¿Cómo realizo un pedido?",
          a: "Solo tienes que elegir el pack que prefieras (1, 2 o 3 frascos), rellenar el formulario de pedido contra reembolso con tus datos de entrega y pulsar en confirmar. No necesitas crear una cuenta.",
        },
        {
          q: "¿Puedo pagar cuando llegue el pedido?",
          a: "Sí. El pago se realiza contra reembolso en el momento de la entrega en tu domicilio.",
        },
        {
          q: "¿Cómo funciona la entrega?",
          a: "Una vez enviado el formulario, tu pedido queda en estado Pendiente de Confirmación. Tras validarlo, se prepara para su envío a la dirección indicada en España. Los plazos concretos de entrega se confirmarán en la configuración logística final.",
        },
        {
          q: "¿Puedo modificar o cancelar mi pedido?",
          a: "Sí. Si necesitas cambiar la dirección o cancelar un pedido antes de que sea expedido, escríbenos lo antes posible a admin@toumitrading.org indicando tu número de pedido.",
        },
        {
          q: "¿Qué debo tener en cuenta antes de usar un complemento alimenticio?",
          a: "No sustituye una dieta equilibrada ni un estilo de vida saludable. No está recomendado para menores de edad y, si estás embarazada, en periodo de lactancia o tomas medicación, consulta previamente con un profesional sanitario.",
        },
      ],
    },
    finalOffer: {
      sectionEyebrow: "TU ELECCIÓN",
      title: "Selecciona tu pack y pide hoy sin pago por adelantado",
      subtitle: "Elige la opción que mejor se adapte a tu rutina y completa tu pedido en menos de un minuto.",
      cta: "CONTINUAR AL FORMULARIO DE PEDIDO",
    },
    orderForm: {
      sectionEyebrow: "PEDIDO CONTRA REEMBOLSO",
      title: "Completa tus datos de envío",
      subtitle: "Sin tarjeta ni cuenta de usuario. Pagarás únicamente al recibir el pedido.",
      summaryTitle: "Resumen de tu pedido",
      productLabel: "Producto",
      bundleLabel: "Pack elegido",
      quantityLabel: "Cantidad",
      shippingLabel: "Envío",
      shippingValue: "Según confirmación operativa",
      totalLabel: "Total a pagar al recibir",
      paymentMethodLabel: "Forma de pago",
      paymentMethodValue: "Pago contra reembolso (efectivo a la entrega)",
      fields: {
        fullName: "Nombre y apellidos *",
        fullNamePlaceholder: "Ej. Laura García Martínez",
        phone: "Teléfono de contacto *",
        address: "Dirección completa *",
        city: "Ciudad / Localidad *",
        postalCode: "Código postal *",
        email: "Correo electrónico",
        emailPlaceholder: "nombre@ejemplo.com",
        emailOptional: "(opcional, para copia del pedido)",
      },
      privacyConsent: "He leído y acepto la Política de Privacidad y autorizo el uso de mis datos para gestionar este pedido contra reembolso.",
      submitButton: "CONFIRMAR PEDIDO CONTRA REEMBOLSO",
      submittingButton: "Estamos procesando tu pedido...",
      codReassurance: "Pedido sujeto a confirmación. No se realiza ningún cobro online.",
      errors: {
        required: "Por favor, completa todos los campos obligatorios.",
        invalidPhone: "Introduce un número de teléfono válido en España (9 dígitos).",
        invalidPostalCode: "Introduce un código postal español válido (5 dígitos, entre 01000 y 52999).",
        invalidEmail: "El correo electrónico introducido no tiene un formato válido.",
        consentRequired: "Debes aceptar la política de privacidad para enviar el pedido.",
        duplicateOrder: "Ya hemos recibido un pedido idéntico hace unos instantes. Revisa tu confirmación o espera unos minutos.",
        genericServer: "No hemos podido registrar tu pedido en este momento. Por favor, inténtalo de nuevo.",
      },
    },
    stickyBar: {
      cta: "ELEGIR PACK Y PEDIR",
    },
    thankYou: {
      eyebrow: "PEDIDO REGISTRADO",
      title: "¡Gracias por elegir SerenaVía!",
      subtitle:
        "Tu pedido ha sido recibido correctamente. Nuestro equipo revisará los datos y se pondrá en contacto contigo si necesitamos confirmar algún detalle. Gracias por confiar en nosotros. Estamos encantados de acompañarte en tu rutina de bienestar.",
      orderIdLabel: "Referencia del pedido",
      statusLabel: "Estado actual",
      statusPending: "Pendiente de confirmación",
      summaryTitle: "Detalle del pedido",
      customerTitle: "Datos de entrega",
      nextStepsTitle: "¿Qué ocurre ahora?",
      nextSteps: [
        "Nuestro equipo revisará tus datos de entrega para confirmar el pedido.",
        "Cuando el pedido sea confirmado y expedido, el pago se realizará contra reembolso en la entrega.",
        "Si necesitas modificar algún dato, escríbenos a admin@toumitrading.org indicando tu referencia.",
      ],
      backHome: "Volver a la tienda",
      contactSupport: "Contactar con soporte",
    },
    footer: {
      tagline: "Rutinas diarias de bienestar sencillas y transparentes. Operado por Toumi Trading.",
      contactLabel: "Contacto",
      countryLabel: "País e idioma",
      linksTitle: "Información",
      legalTitle: "Políticas legales",
      links: {
        privacy: "Política de Privacidad",
        terms: "Términos y Condiciones",
        shipping: "Envíos y Entregas",
        returns: "Devoluciones y Reembolsos",
        contact: "Contacto",
        faq: "Preguntas Frecuentes",
      },
      disclaimer:
        "Cortisol Balance es un complemento alimenticio, no un medicamento. No está destinado a diagnosticar, tratar, curar ni prevenir ninguna enfermedad.",
      copyright: "Toumi Trading · SerenaVía. Todos los derechos reservados.",
    },
    cookieBanner: {
      message: "Utilizamos cookies esenciales para recordar tu país y tu selección de pedido, y cookies analíticas opcionales solo si las aceptas.",
      acceptEssential: "Solo esenciales",
      acceptAnalytics: "Aceptar analíticas",
      privacyLink: "Ver privacidad",
    },
  },
  pt: {
    countryModal: {
      title: "Where are you visiting from?",
      subtitle: "Seleciona o teu país para ver o idioma, a validação postal e o envio à cobrança correspondentes.",
      spainLabel: "Spain",
      spainSub: "Español · EUR (€) · Pago contra reembolso",
      portugalLabel: "Portugal",
      portugalSub: "Português · EUR (€) · Pagamento à cobrança",
    },
    announcement: {
      text: "Portugal: Pagamento à cobrança disponível · Paga apenas quando receberes a tua encomenda",
    },
    header: {
      navFormula: "Fórmula",
      navOffers: "Packs",
      navFaq: "Perguntas",
      navOrder: "Encomendar",
      selectedSummary: "Selecionado",
      bottle: "frasco",
      bottles: "frascos",
    },
    hero: {
      eyebrow: "SERENAVÍA · SUPLEMENTO ALIMENTAR",
      title: "Três ingredientes. Uma rotina de bem-estar mais simples.",
      subtitle:
        "Descobre Cortisol Balance da SerenaVía, com glicinato de magnésio, L-teanina e ashwagandha.",
      features: [
        "60 cápsulas por frasco · Formato prático para o dia a dia",
        "Glicinato de magnésio (200 mg), L-teanina (150 mg) e ashwagandha (150 mg)",
      ],
      priceLabel: "Pack selecionado",
      offerSelectorLabel: "ESCOLHE O TEU FORMATO",
      offerSelectorSubtitle:
        "Todos os preços incluem IVA aplicável e são pagos em euros no ato da entrega.",
      cta: "CONTINUAR PARA O FORMULÁRIO DE ENCOMENDA",
      codNote: "Pagas apenas ao receber a tua encomenda em casa. Sem pagamento online.",
      imageAlt: "Frasco de Cortisol Balance da SerenaVía sobre pedra natural",
      reassurance: {
        cod: "Pagamento à cobrança",
        country: "Envio em Portugal",
        payOnDelivery: "Pagas ao receber a encomenda",
      },
    },
    offers: {
      sectionEyebrow: "ESCOLHE O TEU FORMATO",
      sectionTitle: "Opções de compra",
      sectionSubtitle: "Todos os preços são apresentados em euros e pagos no ato da entrega.",
      recommendedBadge: "Recomendado",
      bestValueBadge: "Melhor valor",
      bottleSingular: "frasco",
      bottlePlural: "frascos",
      capsulesLabel: "cápsulas",
      perBottle: "por frasco",
      savingsPrefix: "Poupas",
      discountSuffix: "desc.",
      selectedLabel: "Selecionado",
      selectLabel: "Selecionar",
      singleTitle: "1 Frasco — Início",
      doubleTitle: "2 Frascos — Rotina contínua",
      tripleTitle: "3 Frascos — Pack poupança",
    },
    trust: {
      sectionTitle: "Compra com tranquilidade em Portugal",
      items: [
        {
          title: "Pagamento à cobrança",
          description: "Não precisas de introduzir cartão bancário. Pagas o valor em numerário ao estafeta quando receberes a encomenda.",
        },
        {
          title: "Gestão segura dos teus dados",
          description: "Pedimos apenas os dados necessários para preparar e entregar a tua encomenda. Nunca guardamos dados de cartões.",
        },
        {
          title: "Confirmação e apoio ao cliente",
          description: "Cada encomenda fica registada como pendente de confirmação. Apoio ao cliente em admin@toumitrading.org.",
        },
        {
          title: "Entrega ao domicílio em Portugal",
          description: "Validamos o teu código postal e telefone antes da expedição para evitar falhas na entrega.",
        },
      ],
    },
    ingredients: {
      sectionEyebrow: "COMPOSIÇÃO TRANSPARENTE",
      sectionTitle: "Três ingredientes selecionados",
      sectionSubtitle:
        "Cortisol Balance reúne três ingredientes habituais em suplementos alimentares pensados para adultos com um estilo de vida equilibrado.",
      verificationNote:
        "Nota: As quantidades indicadas correspondem à especificação do fornecedor e aguardam verificação final face ao rótulo oficial antes do lançamento definitivo.",
      perCapsule: "por cápsula (dado do fornecedor)",
      cards: {
        magnesium: {
          name: "Glicinato de Magnésio",
          tagline: "Forma quelada de magnésio",
          description:
            "O magnésio é um mineral essencial presente na alimentação diária. Na forma de glicinato, combina-se com o aminoácido glicina num formato prático em cápsulas.",
        },
        theanine: {
          name: "L-Teanina",
          tagline: "Aminoácido presente no chá",
          description:
            "A L-teanina é um aminoácido natural encontrado sobretudo nas folhas de chá verde e utilizado regularmente em fórmulas de bem-estar quotidiano.",
        },
        ashwagandha: {
          name: "Ashwagandha",
          tagline: "Extrato botânico tradicional",
          description:
            "Withania somnifera é uma planta utilizada tradicionalmente em rotinas de bem-estar, integrada nesta fórmula juntamente com magnésio e L-teanina.",
        },
      },
    },
    formula: {
      sectionEyebrow: "A NOSSA FILOSOFIA",
      title: "Uma fórmula. Três ingredientes.",
      paragraph1:
        "Em vez de misturas complexas difíceis de interpretar, Cortisol Balance aposta na clareza: glicinato de magnésio, L-teanina e ashwagandha reunidos num único suplemento alimentar em cápsulas.",
      paragraph2:
        "Foi pensado para adultos que pretendem integrar um suplemento nutricional simples numa alimentação variada e num estilo de vida equilibrado.",
      bullets: [
        "Composição direta com três ingredientes principais",
        "60 cápsulas por frasco para uma rotina prática",
        "Informação clara e sem promessas médicas infundadas",
      ],
    },
    details: {
      sectionEyebrow: "FICHA DO PRODUTO",
      sectionTitle: "Detalhes e especificações",
      rows: [
        { label: "Nome do produto", value: "Cortisol Balance (SerenaVía)" },
        { label: "Tipo de produto", value: "Suplemento alimentar" },
        { label: "Apresentação", value: "Frasco com 60 cápsulas" },
        {
          label: "Ingredientes por cápsula (segundo fornecedor)",
          value: "Glicinato de Magnésio 200 mg · L-Teanina 150 mg · Ashwagandha 150 mg",
        },
        { label: "Empresa operadora", value: "Toumi Trading" },
      ],
      precautionsTitle: "Precauções gerais",
      precautionsText:
        "Os suplementos alimentares não devem ser utilizados como substitutos de um regime alimentar variado e equilibrado e de um modo de vida saudável. Manter fora do alcance das crianças. Destinado apenas a adultos. Em caso de gravidez, amamentação, toma de medicação ou condição clínica prévia, consulta um profissional de saúde antes de tomar qualquer suplemento.",
      usageTitle: "Modo de utilização",
      usageText:
        "As instruções definitivas de toma serão publicadas após a verificação final do rótulo oficial do produto.",
    },
    lifestyle: {
      sectionEyebrow: "BEM-ESTAR QUOTIDIANO",
      title: "Pensado para acompanhar o teu dia a dia",
      body1:
        "Uma rotina consistente não precisa de ser complicada. Ter as cápsulas junto ao teu espaço habitual facilita manter a regularidade sem esforço.",
      body2:
        "A SerenaVía acompanha hábitos saudáveis como uma alimentação equilibrada, pausas conscientes e organização diária.",
    },
    gallery: {
      sectionEyebrow: "GALERIA DO PRODUTO",
      sectionTitle: "Cortisol Balance ao pormenor",
      captions: [
        "Apresentação principal de 60 cápsulas",
        "Ingredientes de origem vegetal e mineral",
        "Integração simples na rotina diária",
        "Formato em cápsulas fáceis de tomar",
        "Pack poupança de três frascos",
        "Minimalismo e serenidade em cada detalhe",
      ],
    },
    reviews: {
      sectionEyebrow: "TRANSPARÊNCIA",
      sectionTitle: "Avaliações de clientes",
      emptyNotice:
        "Ainda não existem avaliações verificadas publicadas para este lançamento. Na SerenaVía apenas apresentaremos opiniões reais de clientes que receberam a sua encomenda.",
    },
    faq: {
      sectionEyebrow: "PERGUNTAS FREQUENTES",
      sectionTitle: "Esclarecemos as tuas dúvidas",
      items: [
        {
          q: "O que é o Cortisol Balance?",
          a: "É um suplemento alimentar da SerenaVía que combina glicinato de magnésio, L-teanina e ashwagandha em cápsulas, pensado para adultos que pretendem complementar a sua rotina diária de bem-estar.",
        },
        {
          q: "Que ingredientes contém?",
          a: "Segundo a informação fornecida pelo fabricante, cada cápsula contém glicinato de magnésio (200 mg), L-teanina (150 mg) e ashwagandha (150 mg). Estes valores aguardam verificação final face ao rótulo oficial.",
        },
        {
          q: "Quantas cápsulas inclui cada frasco?",
          a: "Cada frasco contém 60 cápsulas.",
        },
        {
          q: "Como faço uma encomenda?",
          a: "Basta escolheres o pack pretendido (1, 2 ou 3 frascos), preencheres o formulário de pagamento à cobrança com os teus dados de entrega e confirmares. Não precisas de criar conta.",
        },
        {
          q: "Posso pagar quando a encomenda chegar?",
          a: "Sim. O pagamento é feito à cobrança no momento da entrega na tua morada.",
        },
        {
          q: "Como funciona a entrega?",
          a: "Depois de submeteres o formulário, a tua encomenda fica em estado Pendente de Confirmação. Após validação, segue para expedição para a morada indicada em Portugal.",
        },
        {
          q: "Posso alterar ou cancelar a minha encomenda?",
          a: "Sim. Se precisares de alterar a morada ou cancelar antes da expedição, escreve-nos o quanto antes para admin@toumitrading.org com a referência da encomenda.",
        },
        {
          q: "O que devo saber antes de utilizar um suplemento alimentar?",
          a: "Não substitui uma alimentação variada nem um estilo de vida saudável. Não é recomendado a menores e, em caso de gravidez, amamentação ou toma de medicação, consulta um profissional de saúde.",
        },
      ],
    },
    finalOffer: {
      sectionEyebrow: "A TUA ESCOLHA",
      title: "Seleciona o teu pack e encomenda hoje sem pagamento antecipado",
      subtitle: "Escolhe a opção mais adequada à tua rotina e conclui a encomenda em menos de um minuto.",
      cta: "CONTINUAR PARA O FORMULÁRIO",
    },
    orderForm: {
      sectionEyebrow: "ENCOMENDA À COBRANÇA",
      title: "Preenche os teus dados de entrega",
      subtitle: "Sem cartão nem conta de utilizador. Pagas apenas quando receberes a encomenda.",
      summaryTitle: "Resumo da encomenda",
      productLabel: "Produto",
      bundleLabel: "Pack escolhido",
      quantityLabel: "Quantidade",
      shippingLabel: "Envio",
      shippingValue: "Conforme confirmação operacional",
      totalLabel: "Total a pagar na entrega",
      paymentMethodLabel: "Método de pagamento",
      paymentMethodValue: "Pagamento à cobrança (numerário na entrega)",
      fields: {
        fullName: "Nome completo *",
        fullNamePlaceholder: "Ex. Mariana Silva Ferreira",
        phone: "Telefone de contacto *",
        address: "Morada completa *",
        city: "Cidade / Localidade *",
        postalCode: "Código postal *",
        email: "Email",
        emailPlaceholder: "nome@exemplo.pt",
        emailOptional: "(opcional, para cópia da encomenda)",
      },
      privacyConsent: "Li e aceito a Política de Privacidade e autorizo o tratamento dos meus dados para gerir esta encomenda à cobrança.",
      submitButton: "CONFIRMAR ENCOMENDA À COBRANÇA",
      submittingButton: "A registar a tua encomenda...",
      codReassurance: "Encomenda sujeita a confirmação. Não é efetuada qualquer cobrança online.",
      errors: {
        required: "Por favor, preenche todos os campos obrigatórios.",
        invalidPhone: "Introduz um número de telefone válido em Portugal (9 dígitos).",
        invalidPostalCode: "Introduz um código postal português válido (formato 1234-567).",
        invalidEmail: "O email introduzido não tem um formato válido.",
        consentRequired: "Deves aceitar a política de privacidade para submeter a encomenda.",
        duplicateOrder: "Já recebemos uma encomenda idêntica há instantes. Verifica a tua confirmação ou aguarda alguns minutos.",
        genericServer: "Não foi possível registar a encomenda neste momento. Os teus dados mantêm-se preenchidos; tenta novamente.",
      },
    },
    stickyBar: {
      cta: "Encomendar",
    },
    thankYou: {
      eyebrow: "ENCOMENDA REGISTADA",
      title: "Obrigado pela tua encomenda na SerenaVía",
      subtitle: "Recebemos o teu pedido com sucesso. A tua encomenda ficou registada e encontra-se pendente de confirmação.",
      orderIdLabel: "Referência da encomenda",
      statusLabel: "Estado atual",
      statusPending: "Pendente de confirmação",
      summaryTitle: "Detalhes da encomenda",
      customerTitle: "Dados de entrega",
      nextStepsTitle: "O que acontece agora?",
      nextSteps: [
        "A nossa equipa irá rever os teus dados de entrega para confirmar a encomenda.",
        "Após confirmação e expedição, o pagamento será feito à cobrança no momento da entrega.",
        "Se precisares de alterar algum dado, escreve para admin@toumitrading.org com a tua referência.",
      ],
      backHome: "Voltar à loja",
      contactSupport: "Contactar apoio ao cliente",
    },
    footer: {
      tagline: "Rotinas diárias de bem-estar simples e transparentes. Operado por Toumi Trading.",
      contactLabel: "Contacto",
      countryLabel: "País e idioma",
      linksTitle: "Informação",
      legalTitle: "Políticas legais",
      links: {
        privacy: "Política de Privacidade",
        terms: "Termos e Condições",
        shipping: "Envios e Entregas",
        returns: "Devoluções e Reembolsos",
        contact: "Contacto",
        faq: "Perguntas Frequentes",
      },
      disclaimer:
        "Cortisol Balance é um suplemento alimentar, não um medicamento. Não se destina a diagnosticar, tratar, curar ou prevenir qualquer doença.",
      copyright: "Toumi Trading · SerenaVía. Todos os direitos reservados.",
    },
    cookieBanner: {
      message: "Utilizamos cookies essenciais para guardar o teu país e a tua seleção de encomenda, e cookies analíticos opcionais apenas se os aceitares.",
      acceptEssential: "Apenas essenciais",
      acceptAnalytics: "Aceitar analíticos",
      privacyLink: "Ver privacidade",
    },
  },
};

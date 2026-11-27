export const BRAND_CONFIG = {
  name: "SerenaVía",
  company: "Toumi Trading",
  email: "admin@toumitrading.org",
  logoPath: "/assets/brand/logo.jpg",
  colors: {
    warmIvory: "#F6F0E7",
    sageGreen: "#DCE5D7",
    deepBotanicalGreen: "#3D5B4C",
    softChampagne: "#D7B68A",
    white: "#FFFFFF",
  },
  // Configuration placeholders: must be completed by Toumi Trading before launch
  legalPlaceholders: {
    companyRegistrationNumber: "[CONFIG_REQUIRED: COMPANY_REGISTRATION_NUMBER]",
    legalAddress: "[CONFIG_REQUIRED: LEGAL_ADDRESS]",
    warehouseAddress: "[CONFIG_REQUIRED: WAREHOUSE_ADDRESS]",
    returnAddress: "[CONFIG_REQUIRED: RETURN_ADDRESS]",
    supportHours: "[CONFIG_REQUIRED: CUSTOMER_SUPPORT_HOURS]",
    deliveryTimeEstimateEs: "[CONFIG_REQUIRED: ESTIMATED_DELIVERY_DAYS_ES]",
    deliveryTimeEstimatePt: "[CONFIG_REQUIRED: ESTIMATED_DELIVERY_DAYS_PT]",
  },
} as const;

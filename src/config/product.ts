export type OfferId = "single" | "double" | "triple";

export interface BundleOffer {
  id: OfferId;
  bottles: number;
  capsules: number;
  regularTotalEur: number;
  priceEur: number;
  pricePerBottleEur: number;
  savingsEur: number;
  discountPercent: number;
  recommended?: boolean;
  bestValue?: boolean;
  image: string;
}

export interface IngredientSpec {
  id: "magnesium" | "theanine" | "ashwagandha";
  amountPerCapsule: string;
}

export const PRODUCT_CONFIG = {
  id: "cortisol-balance",
  name: "Cortisol Balance",
  capsulesPerBottle: 60,
  currency: "EUR" as const,
  currencySymbol: "€",
  singleBottlePriceEur: 39.99,
  supplierFormulaNotePendingVerification: true,
  ingredients: [
    {
      id: "magnesium",
      amountPerCapsule: "200 mg",
    },
    {
      id: "theanine",
      amountPerCapsule: "150 mg",
    },
    {
      id: "ashwagandha",
      amountPerCapsule: "150 mg",
    },
  ] satisfies IngredientSpec[],
  images: {
    hero: "/assets/products/cortisol-balance/hero.jpg",
    ingredientsDetail:
      "/assets/products/cortisol-balance/gallery/ingredients-detail.jpg",
    lifestyleMorning:
      "/assets/products/cortisol-balance/gallery/lifestyle-morning.jpg",
    detail: "/assets/products/cortisol-balance/gallery/detail.jpg",
    bundle3Bottles:
      "/assets/products/cortisol-balance/gallery/bundle-3-bottles.jpg",
    storytelling: "/assets/products/cortisol-balance/gallery/storytelling.jpg",
    illustrativeCustomer1:
      "/assets/products/cortisol-balance/gallery/illustrative-customer-1.jpg",
    illustrativeCustomer2:
      "/assets/products/cortisol-balance/gallery/illustrative-customer-2.jpg",
  },
  offers: [
    {
      id: "single",
      bottles: 1,
      capsules: 60,
      regularTotalEur: 39.99,
      priceEur: 39.99,
      pricePerBottleEur: 39.99,
      savingsEur: 0,
      discountPercent: 0,
      image: "/assets/products/cortisol-balance/hero.jpg",
    },
    {
      id: "double",
      bottles: 2,
      capsules: 120,
      regularTotalEur: 79.98,
      priceEur: 59.99,
      pricePerBottleEur: 30.0,
      savingsEur: 19.99,
      discountPercent: 25,
      recommended: true,
      image: "/assets/products/cortisol-balance/gallery/detail.jpg",
    },
    {
      id: "triple",
      bottles: 3,
      capsules: 180,
      regularTotalEur: 119.97,
      priceEur: 74.99,
      pricePerBottleEur: 25.0,
      savingsEur: 44.98,
      discountPercent: 37.5,
      bestValue: true,
      image: "/assets/products/cortisol-balance/gallery/bundle-3-bottles.jpg",
    },
  ] satisfies BundleOffer[],
  defaultOfferId: "double" as OfferId,
} as const;

export function getOfferById(id: OfferId): BundleOffer {
  return (
    PRODUCT_CONFIG.offers.find((o) => o.id === id) ?? PRODUCT_CONFIG.offers[1]
  );
}

export function formatEur(amount: number): string {
  return `€${amount.toFixed(2).replace(".", ",")}`;
}

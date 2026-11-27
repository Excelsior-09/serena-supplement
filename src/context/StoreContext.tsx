"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  COUNTRIES,
  TRANSLATIONS,
  type CountryCode,
  type CountryConfig,
  type Translations,
} from "@/lib/i18n";
import {
  PRODUCT_CONFIG,
  getOfferById,
  type BundleOffer,
  type OfferId,
} from "@/config/product";

export type ConsentState = "essential" | "analytics" | null;

interface StoreContextValue {
  country: CountryCode;
  countryConfig: CountryConfig;
  t: Translations;
  hasSelectedCountry: boolean;
  setCountry: (code: CountryCode) => void;
  selectedOfferId: OfferId;
  selectedOffer: BundleOffer;
  setSelectedOfferId: (id: OfferId) => void;
  consent: ConsentState;
  setConsent: (value: "essential" | "analytics") => void;
  trackEvent: (
    type: "page_visit" | "offer_select" | "form_start",
    offerId?: OfferId,
    valueEur?: number
  ) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const COUNTRY_STORAGE_KEY = "serenavia_country";
const OFFER_STORAGE_KEY = "serenavia_offer";
const CONSENT_STORAGE_KEY = "serenavia_consent";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [country, setCountryState] = useState<CountryCode>("ES");
  const [hasSelectedCountry, setHasSelectedCountry] = useState<boolean>(true);
  const [selectedOfferId, setSelectedOfferIdState] = useState<OfferId>(
    PRODUCT_CONFIG.defaultOfferId
  );
  const [consent, setConsentState] = useState<ConsentState>("essential");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const savedCountry = window.localStorage.getItem(COUNTRY_STORAGE_KEY);
    if (savedCountry === "ES" || savedCountry === "PT") {
      setCountryState(savedCountry);
      setHasSelectedCountry(true);
    } else {
      setHasSelectedCountry(false);
    }

    const savedOffer = window.localStorage.getItem(OFFER_STORAGE_KEY);
    if (
      savedOffer === "single" ||
      savedOffer === "double" ||
      savedOffer === "triple"
    ) {
      setSelectedOfferIdState(savedOffer);
    }

    const savedConsent = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (savedConsent === "essential" || savedConsent === "analytics") {
      setConsentState(savedConsent);
    } else {
      setConsentState(null);
    }

    setHydrated(true);
  }, []);

  const setCountry = useCallback((code: CountryCode) => {
    setCountryState(code);
    setHasSelectedCountry(true);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(COUNTRY_STORAGE_KEY, code);
      document.documentElement.lang = COUNTRIES[code].locale;
    }
  }, []);

  const setConsent = useCallback((value: "essential" | "analytics") => {
    setConsentState(value);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    }
  }, []);

  const trackEvent = useCallback(
    (
      type: "page_visit" | "offer_select" | "form_start",
      offerId?: OfferId,
      valueEur?: number
    ) => {
      if (consent !== "analytics") return;
      void fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          country,
          offerId,
          valueEur,
        }),
      }).catch(() => {});
    },
    [consent, country]
  );

  const setSelectedOfferId = useCallback(
    (id: OfferId) => {
      setSelectedOfferIdState(id);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(OFFER_STORAGE_KEY, id);
      }
      const offer = getOfferById(id);
      trackEvent("offer_select", id, offer.priceEur);
    },
    [trackEvent]
  );

  useEffect(() => {
    if (!hydrated || consent !== "analytics") return;
    const visitKey = "serenavia_visit_tracked";
    if (window.sessionStorage.getItem(visitKey)) return;
    window.sessionStorage.setItem(visitKey, "1");
    trackEvent("page_visit");
  }, [hydrated, consent, trackEvent]);

  const value = useMemo<StoreContextValue>(() => {
    const countryConfig = COUNTRIES[country];
    const t = TRANSLATIONS[countryConfig.locale];
    const selectedOffer = getOfferById(selectedOfferId);
    return {
      country,
      countryConfig,
      t,
      hasSelectedCountry: hydrated ? hasSelectedCountry : true,
      setCountry,
      selectedOfferId,
      selectedOffer,
      setSelectedOfferId,
      consent: hydrated ? consent : "essential",
      setConsent,
      trackEvent,
    };
  }, [
    country,
    hydrated,
    hasSelectedCountry,
    setCountry,
    selectedOfferId,
    setSelectedOfferId,
    consent,
    setConsent,
    trackEvent,
  ]);

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}

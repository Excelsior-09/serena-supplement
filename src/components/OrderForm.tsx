"use client";

import React, { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Lock, Truck } from "lucide-react";
import { PRODUCT_CONFIG, formatEur } from "@/config/product";
import { useStore } from "@/context/StoreContext";
import {
  isValidOptionalEmail,
  isValidPhone,
  isValidPostalCode,
} from "@/lib/validation";

export function OrderForm() {
  const router = useRouter();
  const { country, countryConfig, selectedOffer, t, trackEvent } = useStore();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [email, setEmail] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formStartedRef = useRef(false);
  const idempotencyKeyRef = useRef<string | null>(null);

  const bottleWord =
    selectedOffer.bottles === 1
      ? t.offers.bottleSingular
      : t.offers.bottlePlural;

  const bundleTitle = useMemo(() => {
    if (selectedOffer.id === "single") return t.offers.singleTitle;
    if (selectedOffer.id === "double") return t.offers.doubleTitle;
    return t.offers.tripleTitle;
  }, [selectedOffer.id, t]);

  const handleFormFocus = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackEvent("form_start", selectedOffer.id, selectedOffer.priceEur);
      if (typeof window !== "undefined" && (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq) {
        (window as unknown as { fbq: (...args: unknown[]) => void }).fbq("track", "InitiateCheckout", {
          content_name: PRODUCT_CONFIG.name,
          value: selectedOffer.priceEur,
          currency: "EUR",
          num_items: selectedOffer.bottles,
        });
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMessage(null);

    if (
      !fullName.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      setErrorMessage(t.orderForm.errors.required);
      return;
    }

    if (!isValidPhone(phone, country)) {
      setErrorMessage(t.orderForm.errors.invalidPhone);
      return;
    }

    if (!isValidPostalCode(postalCode, country)) {
      setErrorMessage(t.orderForm.errors.invalidPostalCode);
      return;
    }

    if (!isValidOptionalEmail(email)) {
      setErrorMessage(t.orderForm.errors.invalidEmail);
      return;
    }

    if (!privacyConsent) {
      setErrorMessage(t.orderForm.errors.consentRequired);
      return;
    }

    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/checkout/primecod", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          address: address.trim(),
          city: city.trim(),
          postalCode: postalCode.trim(),
          country,
          selectedBundle: selectedOffer.id,
          privacyConsent,
          idempotencyKey: idempotencyKeyRef.current,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        order?: { orderId: string };
        code?: string;
      };

      if (!response.ok || !data.order?.orderId) {
        if (data.code === "DUPLICATE_ORDER") {
          setErrorMessage(t.orderForm.errors.duplicateOrder);
        } else if (data.code === "INVALID_PHONE") {
          setErrorMessage(t.orderForm.errors.invalidPhone);
        } else if (data.code === "INVALID_POSTAL_CODE") {
          setErrorMessage(t.orderForm.errors.invalidPostalCode);
        } else if (data.code === "INVALID_EMAIL") {
          setErrorMessage(t.orderForm.errors.invalidEmail);
        } else {
          setErrorMessage(t.orderForm.errors.genericServer);
        }
        setIsSubmitting(false);
        return;
      }

      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(
          `serenavia_order_${data.order.orderId}`,
          JSON.stringify(data.order)
        );
        if ((window as unknown as { fbq?: (...args: unknown[]) => void }).fbq) {
          (window as unknown as { fbq: (...args: unknown[]) => void }).fbq("track", "Purchase", {
            content_name: PRODUCT_CONFIG.name,
            value: selectedOffer.priceEur,
            currency: "EUR",
            num_items: selectedOffer.bottles,
          });
        }
      }

      router.push(`/thank-you?orderId=${encodeURIComponent(data.order.orderId)}`);
    } catch {
      setErrorMessage(t.orderForm.errors.genericServer);
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="order-form"
      className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="rounded-3xl border border-[#DCE5D7] bg-white p-5 shadow-sm sm:p-8 lg:p-10">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D5B4C]">
            {t.orderForm.sectionEyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1F2A24]">
            {t.orderForm.title}
          </h2>
          <p className="mt-2 text-sm text-[#55635B]">{t.orderForm.subtitle}</p>
        </div>

        {/* Live Selected Offer Summary */}
        <div className="mt-6 rounded-2xl border border-[#DCE5D7] bg-[#F6F0E7] p-4 sm:p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#3D5B4C]">
            {t.orderForm.summaryTitle}
          </h3>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-[#55635B]">{t.orderForm.productLabel}</dt>
              <dd className="font-medium text-[#1F2A24]">
                {PRODUCT_CONFIG.name}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#55635B]">{t.orderForm.bundleLabel}</dt>
              <dd className="font-medium text-[#1F2A24]">{bundleTitle}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#55635B]">{t.orderForm.quantityLabel}</dt>
              <dd className="font-medium text-[#1F2A24]">
                {selectedOffer.bottles} {bottleWord} ({selectedOffer.capsules}{" "}
                {t.offers.capsulesLabel})
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#55635B]">{t.orderForm.shippingLabel}</dt>
              <dd className="text-[#55635B]">{t.orderForm.shippingValue}</dd>
            </div>
            <div className="flex justify-between gap-2 border-t border-[#DCE5D7] pt-2.5 text-base font-bold text-[#3D5B4C]">
              <dt>{t.orderForm.totalLabel}</dt>
              <dd>{formatEur(selectedOffer.priceEur)}</dd>
            </div>
            <div className="flex items-center gap-2 pt-1 text-xs font-medium text-[#3D5B4C]">
              <Truck className="h-4 w-4 shrink-0" />
              <span>{t.orderForm.paymentMethodValue}</span>
            </div>
          </dl>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          onFocus={handleFormFocus}
          noValidate
          className="mt-6 space-y-4"
        >
          {errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="cod-fullName"
              className="block text-sm font-medium text-[#1F2A24]"
            >
              {t.orderForm.fields.fullName}
            </label>
            <input
              id="cod-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={t.orderForm.fields.fullNamePlaceholder}
              className="mt-1.5 w-full rounded-xl border border-[#DCE5D7] bg-white px-4 py-3 text-base text-[#1F2A24] placeholder:text-[#55635B]/60 focus:border-[#3D5B4C] focus:outline-none focus:ring-2 focus:ring-[#3D5B4C]/20"
            />
          </div>

          <div>
            <label
              htmlFor="cod-phone"
              className="block text-sm font-medium text-[#1F2A24]"
            >
              {t.orderForm.fields.phone}
            </label>
            <div className="mt-1.5 flex overflow-hidden rounded-xl border border-[#DCE5D7] focus-within:border-[#3D5B4C] focus-within:ring-2 focus-within:ring-[#3D5B4C]/20">
              <span className="flex items-center border-r border-[#DCE5D7] bg-[#F6F0E7] px-3.5 text-sm font-semibold text-[#3D5B4C]">
                {countryConfig.flag} {countryConfig.phonePrefix}
              </span>
              <input
                id="cod-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={countryConfig.phonePlaceholder}
                className="w-full bg-white px-4 py-3 text-base text-[#1F2A24] placeholder:text-[#55635B]/60 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="cod-address"
              className="block text-sm font-medium text-[#1F2A24]"
            >
              {t.orderForm.fields.address}
            </label>
            <input
              id="cod-address"
              name="address"
              type="text"
              autoComplete="street-address"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder={countryConfig.addressPlaceholder}
              className="mt-1.5 w-full rounded-xl border border-[#DCE5D7] bg-white px-4 py-3 text-base text-[#1F2A24] placeholder:text-[#55635B]/60 focus:border-[#3D5B4C] focus:outline-none focus:ring-2 focus:ring-[#3D5B4C]/20"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="cod-city"
                className="block text-sm font-medium text-[#1F2A24]"
              >
                {t.orderForm.fields.city}
              </label>
              <input
                id="cod-city"
                name="city"
                type="text"
                autoComplete="address-level2"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={countryConfig.cityPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-[#DCE5D7] bg-white px-4 py-3 text-base text-[#1F2A24] placeholder:text-[#55635B]/60 focus:border-[#3D5B4C] focus:outline-none focus:ring-2 focus:ring-[#3D5B4C]/20"
              />
            </div>

            <div>
              <label
                htmlFor="cod-postalCode"
                className="block text-sm font-medium text-[#1F2A24]"
              >
                {t.orderForm.fields.postalCode}
              </label>
              <input
                id="cod-postalCode"
                name="postalCode"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                required
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder={countryConfig.postalCodePlaceholder}
                className="mt-1.5 w-full rounded-xl border border-[#DCE5D7] bg-white px-4 py-3 text-base text-[#1F2A24] placeholder:text-[#55635B]/60 focus:border-[#3D5B4C] focus:outline-none focus:ring-2 focus:ring-[#3D5B4C]/20"
              />
              <p className="mt-1 text-xs text-[#55635B]">
                {countryConfig.postalCodeHint}
              </p>
            </div>
          </div>

          <div>
            <label
              htmlFor="cod-email"
              className="block text-sm font-medium text-[#1F2A24]"
            >
              {t.orderForm.fields.email}{" "}
              <span className="font-normal text-[#55635B]">
                {t.orderForm.fields.emailOptional}
              </span>
            </label>
            <input
              id="cod-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.orderForm.fields.emailPlaceholder}
              className="mt-1.5 w-full rounded-xl border border-[#DCE5D7] bg-white px-4 py-3 text-base text-[#1F2A24] placeholder:text-[#55635B]/60 focus:border-[#3D5B4C] focus:outline-none focus:ring-2 focus:ring-[#3D5B4C]/20"
            />
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#DCE5D7] bg-[#F6F0E7]/60 p-3.5">
            <input
              type="checkbox"
              checked={privacyConsent}
              onChange={(e) => setPrivacyConsent(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-[#3D5B4C]"
            />
            <span className="text-xs leading-relaxed text-[#55635B]">
              {t.orderForm.privacyConsent}
            </span>
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center rounded-xl bg-[#3D5B4C] px-6 py-4 text-sm font-semibold tracking-wide text-white shadow-sm transition hover:bg-[#2E463A] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting
              ? t.orderForm.submittingButton
              : `${t.orderForm.submitButton} · ${formatEur(selectedOffer.priceEur)}`}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#55635B]">
            <Lock className="h-3.5 w-3.5 text-[#3D5B4C]" />
            <span>{t.orderForm.codReassurance}</span>
          </p>
        </form>
      </div>
    </section>
  );
}

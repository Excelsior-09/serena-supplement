import type { CountryCode } from "./i18n";

export function normalizePhone(raw: string, country: CountryCode): string {
  const digits = raw.replace(/\D/g, "");
  if (country === "ES") {
    const local = digits.startsWith("34") && digits.length === 11 ? digits.slice(2) : digits;
    return local ? `+34${local}` : "";
  }
  const local = digits.startsWith("351") && digits.length === 12 ? digits.slice(3) : digits;
  return local ? `+351${local}` : "";
}

export function isValidPhone(raw: string, country: CountryCode): boolean {
  const digits = raw.replace(/\D/g, "");
  if (country === "ES") {
    const local = digits.startsWith("34") && digits.length === 11 ? digits.slice(2) : digits;
    // Spanish mobile (6xx/7xx) or landline (8xx/9xx), 9 digits total
    return /^[6789]\d{8}$/.test(local);
  }
  const local = digits.startsWith("351") && digits.length === 12 ? digits.slice(3) : digits;
  // Portuguese mobile (91/92/93/96/9x) or landline (2x), 9 digits total
  return /^[29]\d{8}$/.test(local);
}

export function normalizePostalCode(raw: string, country: CountryCode): string {
  const trimmed = raw.trim();
  if (country === "ES") {
    return trimmed.replace(/\s+/g, "");
  }
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length === 7) {
    return `${digits.slice(0, 4)}-${digits.slice(4)}`;
  }
  return trimmed;
}

export function isValidPostalCode(raw: string, country: CountryCode): boolean {
  const normalized = normalizePostalCode(raw, country);
  if (country === "ES") {
    // Spanish postal codes: 01000 to 52999
    if (!/^\d{5}$/.test(normalized)) return false;
    const num = Number(normalized);
    return num >= 1000 && num <= 52999;
  }
  // Portuguese postal codes: 1000-001 to 9999-999
  return /^[1-9]\d{3}-\d{3}$/.test(normalized);
}

export function isValidOptionalEmail(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

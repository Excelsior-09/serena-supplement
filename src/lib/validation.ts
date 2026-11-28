import type { CountryCode } from "./i18n";

/**
 * Normalizes a user-entered phone number into standard international E.164 format (+34... or +351...)
 * for COD order notifications and fulfillment integration.
 *
 * Handles:
 * - Numbers with leading '+'
 * - Numbers with leading '00' international prefix (e.g. 0034, 00351)
 * - Numbers with explicit country prefix without '+' (e.g. 34612..., 351912...)
 * - Domestic/national numbers entered without country prefix
 * - Strips all formatting characters (spaces, hyphens, periods, parentheses)
 * - Never produces duplicated prefixes (e.g. +34+34 or +3434)
 */
export function normalizePhone(raw: string, country: CountryCode): string {
  if (!raw || typeof raw !== "string") return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";

  // Check if user explicitly provided a leading '+'
  const hasLeadingPlus = trimmed.startsWith("+");
  // Extract all digit characters
  const digits = trimmed.replace(/\D/g, "");
  if (!digits) return "";

  // Case 1: International prefix with '00' (e.g. 0034... or 00351...)
  if (digits.startsWith("0034")) {
    const local = digits.slice(4).startsWith("0") ? digits.slice(5) : digits.slice(4);
    return `+34${local}`;
  }
  if (digits.startsWith("00351")) {
    const local = digits.slice(5).startsWith("0") ? digits.slice(6) : digits.slice(5);
    return `+351${local}`;
  }
  if (digits.startsWith("00")) {
    return `+${digits.slice(2)}`;
  }

  // Case 2: User started with '+'
  if (hasLeadingPlus) {
    if (digits.startsWith("340") && digits.length >= 12) {
      return `+34${digits.slice(3)}`;
    }
    if (digits.startsWith("3510") && digits.length >= 13) {
      return `+351${digits.slice(4)}`;
    }
    return `+${digits}`;
  }

  // Case 3: Explicit country code without '+'
  if (digits.startsWith("34") && digits.length >= 11) {
    const local = digits.startsWith("340") && digits.length >= 12 ? digits.slice(3) : digits.slice(2);
    return `+34${local}`;
  }
  if (digits.startsWith("351") && digits.length >= 12) {
    const local = digits.startsWith("3510") && digits.length >= 13 ? digits.slice(4) : digits.slice(3);
    return `+351${local}`;
  }

  // Case 4: Domestic number without country code
  const prefix = country === "PT" ? "+351" : "+34";
  return `${prefix}${digits}`;
}

/**
 * Validates whether a raw phone number input is plausible and acceptable
 * for Spain and Portugal COD checkout.
 *
 * Requirements:
 * - Natural phone input (spaces, hyphens, parentheses, dots allowed)
 * - Does NOT enforce exactly 9 digits on raw input
 * - Accepts Spanish & Portuguese mobile and landline formats
 * - Accepts international prefixes (+34, +351, 0034, 00351) or bare national numbers
 * - Rejects non-phone characters (letters, symbols), dummy repeating digits, or improper length (< 8 or > 15 digits)
 */
export function isValidPhone(raw: string, country: CountryCode): boolean {
  if (!raw || typeof raw !== "string") return false;
  const trimmed = raw.trim();
  if (!trimmed) return false;

  // Only allow digits, spaces, hyphens, periods, parentheses, and an optional leading '+'
  if (!/^\+?[\d\s\-().]+$/.test(trimmed)) {
    return false;
  }

  // Ensure '+' appears at most once and only at the very start
  const plusCount = (trimmed.match(/\+/g) || []).length;
  if (plusCount > 1 || (plusCount === 1 && !trimmed.startsWith("+"))) {
    return false;
  }

  // Extract pure digits
  const allDigits = trimmed.replace(/\D/g, "");

  // International phone sanity check (E.164: min 8 digits, max 15 digits)
  if (allDigits.length < 8 || allDigits.length > 15) {
    return false;
  }

  // Reject all-identical dummy sequences (e.g. 000000000, 111111111, 999999999)
  if (/^(\d)\1+$/.test(allDigits)) {
    return false;
  }

  // Determine local national number after stripping any country prefixes
  let localDigits = allDigits;
  if (allDigits.startsWith("0034")) {
    localDigits = allDigits.slice(4);
  } else if (allDigits.startsWith("00351")) {
    localDigits = allDigits.slice(5);
  } else if (allDigits.startsWith("34") && (trimmed.startsWith("+") || allDigits.length >= 11)) {
    localDigits = allDigits.slice(2);
  } else if (allDigits.startsWith("351") && (trimmed.startsWith("+") || allDigits.length >= 12)) {
    localDigits = allDigits.slice(3);
  }

  // Handle optional leading trunk zero if entered
  if (localDigits.startsWith("0") && localDigits.length > 8) {
    localDigits = localDigits.slice(1);
  }

  // National phone numbers in Spain & Portugal are 9 digits
  // We accept reasonable 8 to 11 local digits to avoid blocking valid lines
  return localDigits.length >= 8 && localDigits.length <= 11;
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

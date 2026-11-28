import type { CountryCode } from "./i18n";
import type { OfferId } from "@/config/product";

export type FetchLike = (
  input: string | URL | Request,
  init?: RequestInit
) => Promise<Response>;

export interface TelegramConfig {
  botToken: string;
  chatId: string;
}

export interface TelegramOrderDetails {
  orderId: string;
  sku: string;
  productName: string;
  packName: string;
  quantity: number;
  totalPrice: number;
  customerName: string;
  phone: string;
  email?: string;
  country: CountryCode;
  city: string;
  postalCode: string;
  address: string;
  note?: string;
  orderDate?: Date;
}

export interface TelegramSendResult {
  success: boolean;
  notConfigured?: boolean;
  messageId?: number;
  error?: string;
  httpStatus?: number;
}

/**
 * Safely loads server-side Telegram Bot credentials.
 * Never prefixes with NEXT_PUBLIC_ to guarantee client-side privacy.
 */
export function getTelegramConfig(): TelegramConfig {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim() || "";
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim() || "";
  return { botToken, chatId };
}

/**
 * Formats a Date object into Morocco timezone (Africa/Casablanca)
 * Format: DD/MM/YYYY HH:mm:ss
 */
export function formatMoroccoTimestamp(date: Date = new Date()): string {
  try {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Casablanca",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const parts = formatter.formatToParts(date);
    const get = (type: string) => parts.find((p) => p.type === type)?.value || "";
    return `${get("day")}/${get("month")}/${get("year")} ${get("hour")}:${get("minute")}:${get("second")}`;
  } catch {
    const d = date.toISOString().slice(0, 10).split("-").reverse().join("/");
    const t = date.toISOString().slice(11, 19);
    return `${d} ${t}`;
  }
}

/**
 * Formats pack label based on offer ID / quantity.
 */
export function getPackLabel(offerId: OfferId, quantity: number): string {
  if (quantity === 1 || offerId === "single") return "1 bottle";
  if (quantity === 2 || offerId === "double") return "2 bottles";
  return "3 bottles";
}

/**
 * Builds the plain text Telegram order notification message.
 * Plain text format avoids Markdown/HTML parsing issues from customer names or addresses.
 */
export function buildOrderTelegramMessage(order: TelegramOrderDetails): string {
  const countryName = order.country === "PT" ? "Portugal" : "Spain";
  const customerEmail =
    order.email && order.email.trim() ? order.email.trim() : "Not provided";
  const customerNote =
    order.note && order.note.trim() ? order.note.trim() : "None";
  const moroccoDate = formatMoroccoTimestamp(order.orderDate || new Date());
  const priceFormatted = `€${order.totalPrice.toFixed(2)}`;

  return [
    "🛒 NEW SERENAVÍA ORDER",
    "",
    `Order date: ${moroccoDate}`,
    "Timezone: Africa/Casablanca",
    "",
    `Product: ${order.productName}`,
    `SKU: ${order.sku}`,
    "",
    `Offer: ${order.packName}`,
    `Quantity: ${order.quantity}`,
    `Total: ${priceFormatted}`,
    "Payment: Cash on Delivery",
    "",
    `Customer name: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `Email: ${customerEmail}`,
    "",
    `Country: ${countryName}`,
    `City: ${order.city}`,
    `ZIP code: ${order.postalCode}`,
    `Address: ${order.address}`,
    "",
    `Customer note: ${customerNote}`,
    "",
    "Order status: NEW — PENDING CONFIRMATION",
  ].join("\n");
}

/**
 * Sends a plain text message via the Telegram Bot API sendMessage method.
 * Runs strictly server-side. Never logs the bot token.
 */
export async function sendTelegramMessage(
  text: string,
  fetchImpl: FetchLike = fetch
): Promise<TelegramSendResult> {
  const { botToken, chatId } = getTelegramConfig();

  if (!botToken || !chatId) {
    return {
      success: false,
      notConfigured: true,
      error: "Telegram bot credentials are not configured on the server.",
    };
  }

  const endpoint = `https://api.telegram.org/bot${botToken}/sendMessage`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const response = await fetchImpl(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
      }),
      signal: controller.signal,
    }).finally(() => clearTimeout(timeoutId));

    const responseBody = (await response.json().catch(() => ({}))) as {
      ok?: boolean;
      description?: string;
      result?: { message_id?: number };
    };

    if (!response.ok || !responseBody.ok) {
      const errorDesc = responseBody.description || `HTTP ${response.status}`;
      return {
        success: false,
        httpStatus: response.status,
        error: `Telegram API error: ${errorDesc}`,
      };
    }

    return {
      success: true,
      httpStatus: response.status,
      messageId: responseBody.result?.message_id,
    };
  } catch (err) {
    const isTimeout =
      err instanceof Error &&
      (err.name === "AbortError" || err.message.includes("aborted"));
    return {
      success: false,
      error: isTimeout
        ? "Telegram API connection timed out."
        : "Failed to connect to Telegram API.",
    };
  }
}

/**
 * Sends a structured COD order notification to Telegram.
 */
export async function sendOrderNotificationToTelegram(
  order: TelegramOrderDetails,
  fetchImpl?: FetchLike
): Promise<TelegramSendResult> {
  const messageText = buildOrderTelegramMessage(order);
  return sendTelegramMessage(messageText, fetchImpl);
}

/**
 * Sends an explicit integration test message to Telegram.
 */
export async function sendTelegramTestMessage(
  fetchImpl?: FetchLike
): Promise<TelegramSendResult> {
  const moroccoDate = formatMoroccoTimestamp(new Date());
  const testText = [
    "SERENAVÍA TELEGRAM INTEGRATION TEST",
    "",
    "System: Online",
    "Store: SerenaVía E-Commerce",
    "Destination: Private COD Operations Channel",
    `Timestamp: ${moroccoDate} (Africa/Casablanca)`,
    "",
    "Telegram Bot order notifications are successfully connected and ready.",
  ].join("\n");

  return sendTelegramMessage(testText, fetchImpl);
}

import fs from "node:fs";
import path from "node:path";

// Load .env.local manually for test script
const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf-8");
  for (const line of envContent.split("\n")) {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith("#")) {
      const idx = trimmed.indexOf("=");
      if (idx !== -1) {
        const key = trimmed.slice(0, idx).trim();
        const val = trimmed.slice(idx + 1).trim();
        process.env[key] = val;
      }
    }
  }
}

const botToken = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;

console.log("==================================================");
console.log("SERENAVÍA TELEGRAM INTEGRATION LIVE TEST SUITE");
console.log("==================================================");
console.log(`Bot Token configured: ${botToken ? "YES (" + botToken.slice(0, 8) + "...)" : "NO"}`);
console.log(`Chat ID configured: ${chatId ? "YES (" + chatId + ")" : "NO"}\n`);

if (!botToken || !chatId) {
  console.error("Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID in .env.local");
  process.exit(1);
}

// 1. Verify Bot Token with getMe
console.log("[1/5] Verifying Bot Token via Telegram getMe API...");
const getMeRes = await fetch(`https://api.telegram.org/bot${botToken}/getMe`);
const getMeData = await getMeRes.json();
if (!getMeRes.ok || !getMeData.ok) {
  console.error("FAIL: Invalid Bot Token or getMe error:", getMeData);
  process.exit(1);
}
console.log(`SUCCESS: Bot Name: @${getMeData.result.username} (ID: ${getMeData.result.id})\n`);

// Dynamic import of our telegram module using tsx
const {
  sendTelegramTestMessage,
  sendOrderNotificationToTelegram,
  buildOrderTelegramMessage,
  formatMoroccoTimestamp,
} = await import("../src/lib/telegram.ts");

const { processCheckout } = await import("../src/app/api/checkout/route.ts");

// 2. Send the required test message: SERENAVÍA TELEGRAM INTEGRATION TEST
console.log("[2/5] Sending SERENAVÍA TELEGRAM INTEGRATION TEST to chat " + chatId + "...");
const testMessageRes = await sendTelegramTestMessage();
if (!testMessageRes.success) {
  console.error("FAIL: Could not send test message to Telegram chat:", testMessageRes.error);
  process.exit(1);
}
console.log(`SUCCESS: Test message sent! Telegram Message ID: ${testMessageRes.messageId}\n`);

// 3. Test Spain Order (Pack 2: 2 bottles, €59.99)
console.log("[3/5] Testing complete Spain COD Order (Pack 2, 2 bottles, €59.99)...");
const esOrderRes = await processCheckout(
  {
    customerName: "María Carmen García",
    phone: "+34 612 345 678",
    email: "maria.garcia@example.com",
    address: "Calle Gran Vía 28, 4º B",
    city: "Madrid",
    postalCode: "28013",
    country: "ES",
    selectedBundle: "double",
    note: "Por favor llamar antes de entregar",
    privacyConsent: true,
    idempotencyKey: "test-es-" + Date.now(),
  },
  undefined,
  "127.0.0.1"
);

if (esOrderRes.status !== 201) {
  console.error("FAIL: Spain order checkout returned status " + esOrderRes.status, esOrderRes.body);
  process.exit(1);
}
console.log("SUCCESS: Spain order placed successfully! Order ID:", esOrderRes.body.order.orderId);
console.log("SKU:", "PML009045 | Bottles: 2 | Total:", esOrderRes.body.order.totalPrice, "EUR\n");

// 4. Test Portugal Order (Pack 3: 3 bottles, €74.99, empty optional email and note)
console.log("[4/5] Testing Portugal COD Order (Pack 3, 3 bottles, €74.99, empty email & note)...");
const ptOrderRes = await processCheckout(
  {
    customerName: "João Pedro Silva",
    phone: "912 345 678",
    address: "Avenida da Liberdade 110",
    city: "Lisboa",
    postalCode: "1250-146",
    country: "PT",
    selectedBundle: "triple",
    privacyConsent: true,
    idempotencyKey: "test-pt-" + Date.now(),
  },
  undefined,
  "127.0.0.1"
);

if (ptOrderRes.status !== 201) {
  console.error("FAIL: Portugal order checkout returned status " + ptOrderRes.status, ptOrderRes.body);
  process.exit(1);
}
console.log("SUCCESS: Portugal order placed successfully! Order ID:", ptOrderRes.body.order.orderId);
console.log("SKU:", "PML009045 | Bottles: 3 | Total:", ptOrderRes.body.order.totalPrice, "EUR\n");

// 5. Test Invalid phone and invalid product pack validation
console.log("[5/5] Testing invalid inputs rejection...");
const invalidPhoneRes = await processCheckout(
  {
    customerName: "Test User",
    phone: "123", // invalid phone
    address: "Test Street 1",
    city: "Madrid",
    postalCode: "28001",
    country: "ES",
    selectedBundle: "single",
    privacyConsent: true,
  },
  undefined,
  "127.0.0.1"
);

if (invalidPhoneRes.status === 400 && invalidPhoneRes.body.code === "INVALID_PHONE") {
  console.log("SUCCESS: Invalid phone correctly rejected with 400 INVALID_PHONE");
} else {
  console.error("FAIL: Invalid phone was not rejected as expected:", invalidPhoneRes);
  process.exit(1);
}

const invalidBundleRes = await processCheckout(
  {
    customerName: "Test User",
    phone: "612 345 678",
    address: "Test Street 1",
    city: "Madrid",
    postalCode: "28001",
    country: "ES",
    selectedBundle: "invalid_pack_id", // invalid bundle
    privacyConsent: true,
  },
  undefined,
  "127.0.0.1"
);

if (invalidBundleRes.status === 400 && invalidBundleRes.body.code === "INVALID_BUNDLE") {
  console.log("SUCCESS: Invalid bundle correctly rejected with 400 INVALID_BUNDLE");
} else {
  console.error("FAIL: Invalid bundle was not rejected as expected:", invalidBundleRes);
  process.exit(1);
}

console.log("\n==================================================");
console.log("ALL TELEGRAM INTEGRATION TESTS PASSED WITH 100% SUCCESS!");
console.log("==================================================");

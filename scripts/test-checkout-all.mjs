import fs from "node:fs";
import path from "node:path";

// Load .env.local
const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf-8").split("\n")) {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith("#")) {
      const idx = trimmed.indexOf("=");
      if (idx !== -1) {
        process.env[trimmed.slice(0, idx).trim()] = trimmed.slice(idx + 1).trim();
      }
    }
  }
}

const { processCheckout } = await import("../src/app/api/checkout/route.ts");

console.log("=== 1. Testing 1-bottle, 2-bottle, and 3-bottle offers ===");
const offers = [
  { bundle: "single", expectedQty: 1, expectedTotal: 39.99, country: "ES", phone: "611111101", postal: "28001" },
  { bundle: "double", expectedQty: 2, expectedTotal: 59.99, country: "ES", phone: "611111102", postal: "28002" },
  { bundle: "triple", expectedQty: 3, expectedTotal: 74.99, country: "PT", phone: "911111103", postal: "1100-148" },
];

for (const o of offers) {
  const res = await processCheckout(
    {
      customerName: `Test ${o.bundle}`,
      phone: o.phone,
      address: "Calle Test 10",
      city: o.country === "PT" ? "Lisboa" : "Madrid",
      postalCode: o.postal,
      country: o.country,
      selectedBundle: o.bundle,
      privacyConsent: true,
      idempotencyKey: `verify-${o.bundle}-${Date.now()}`,
    },
    undefined,
    "127.0.0.1"
  );

  if (res.status !== 201) {
    console.error(`FAIL [${o.bundle}]: Expected 201, got ${res.status}`, res.body);
    process.exit(1);
  }
  const order = res.body.order;
  if (order.productQuantity !== o.expectedQty || order.totalPrice !== o.expectedTotal) {
    console.error(`FAIL [${o.bundle}]: Price/Qty mismatch`, order);
    process.exit(1);
  }
  console.log(`PASS [${o.bundle}]: Order ${order.orderId} | Qty: ${order.productQuantity} | Total: €${order.totalPrice} | Country: ${order.country}`);
}

console.log("\n=== 2. Testing Telegram failure & retry behavior ===");
const retryKey = `retry-test-${Date.now()}`;
const failingFetch = async () =>
  new Response(JSON.stringify({ ok: false, description: "Simulated Telegram outage" }), {
    status: 500,
    headers: { "Content-Type": "application/json" },
  });

const failRes = await processCheckout(
  {
    customerName: "Retry Test Customer",
    phone: "622222201",
    address: "Calle Retry 5",
    city: "Valencia",
    postalCode: "46001",
    country: "ES",
    selectedBundle: "single",
    privacyConsent: true,
    idempotencyKey: retryKey,
  },
  failingFetch,
  "127.0.0.1"
);

if (failRes.status !== 502 || failRes.body.code !== "TELEGRAM_DELIVERY_FAILED") {
  console.error("FAIL [Telegram Failure]: Expected 502 TELEGRAM_DELIVERY_FAILED, got", failRes);
  process.exit(1);
}
console.log("PASS [Telegram Failure]: Correctly returned HTTP 502 without faking success.");

// Retry with the exact same idempotencyKey now that Telegram is working
const retrySuccessRes = await processCheckout(
  {
    customerName: "Retry Test Customer",
    phone: "622222201",
    address: "Calle Retry 5",
    city: "Valencia",
    postalCode: "46001",
    country: "ES",
    selectedBundle: "single",
    privacyConsent: true,
    idempotencyKey: retryKey,
  },
  undefined,
  "127.0.0.1"
);

if (retrySuccessRes.status !== 201) {
  console.error("FAIL [Retry]: Expected 201 on retry after Telegram failure, got", retrySuccessRes);
  process.exit(1);
}
console.log(`PASS [Retry]: Retry with same idempotencyKey succeeded! Order: ${retrySuccessRes.body.order.orderId}`);
console.log("\nALL VERIFICATION TESTS PASSED!");

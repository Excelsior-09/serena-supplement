import { isValidPhone, normalizePhone } from "../src/lib/validation.ts";

const testCases = [
  // Spanish Numbers (country = ES)
  { raw: "612 345 678", country: "ES", shouldBeValid: true, expectedNormalized: "+34612345678" },
  { raw: "612345678", country: "ES", shouldBeValid: true, expectedNormalized: "+34612345678" },
  { raw: "612-34-56-78", country: "ES", shouldBeValid: true, expectedNormalized: "+34612345678" },
  { raw: "(91) 234 56 78", country: "ES", shouldBeValid: true, expectedNormalized: "+34912345678" },
  { raw: "+34 612 345 678", country: "ES", shouldBeValid: true, expectedNormalized: "+34612345678" },
  { raw: "+34612345678", country: "ES", shouldBeValid: true, expectedNormalized: "+34612345678" },
  { raw: "+34 612-345-678", country: "ES", shouldBeValid: true, expectedNormalized: "+34612345678" },
  { raw: "0034 612 345 678", country: "ES", shouldBeValid: true, expectedNormalized: "+34612345678" },
  { raw: "0034612345678", country: "ES", shouldBeValid: true, expectedNormalized: "+34612345678" },
  { raw: "34 612 345 678", country: "ES", shouldBeValid: true, expectedNormalized: "+34612345678" },
  { raw: "34612345678", country: "ES", shouldBeValid: true, expectedNormalized: "+34612345678" },

  // Portuguese Numbers (country = PT)
  { raw: "912 345 678", country: "PT", shouldBeValid: true, expectedNormalized: "+351912345678" },
  { raw: "912345678", country: "PT", shouldBeValid: true, expectedNormalized: "+351912345678" },
  { raw: "912-345-678", country: "PT", shouldBeValid: true, expectedNormalized: "+351912345678" },
  { raw: "(21) 234 56 78", country: "PT", shouldBeValid: true, expectedNormalized: "+351212345678" },
  { raw: "+351 912 345 678", country: "PT", shouldBeValid: true, expectedNormalized: "+351912345678" },
  { raw: "+351912345678", country: "PT", shouldBeValid: true, expectedNormalized: "+351912345678" },
  { raw: "+351 912-345-678", country: "PT", shouldBeValid: true, expectedNormalized: "+351912345678" },
  { raw: "00351 912 345 678", country: "PT", shouldBeValid: true, expectedNormalized: "+351912345678" },
  { raw: "00351912345678", country: "PT", shouldBeValid: true, expectedNormalized: "+351912345678" },
  { raw: "351 912 345 678", country: "PT", shouldBeValid: true, expectedNormalized: "+351912345678" },
  { raw: "351912345678", country: "PT", shouldBeValid: true, expectedNormalized: "+351912345678" },

  // Cross-Border Numbers
  { raw: "+351 912 345 678", country: "ES", shouldBeValid: true, expectedNormalized: "+351912345678" },
  { raw: "+34 612 345 678", country: "PT", shouldBeValid: true, expectedNormalized: "+34612345678" },
  { raw: "00351 912 345 678", country: "ES", shouldBeValid: true, expectedNormalized: "+351912345678" },
  { raw: "0034 612 345 678", country: "PT", shouldBeValid: true, expectedNormalized: "+34612345678" },

  // Invalid Numbers
  { raw: "", country: "ES", shouldBeValid: false },
  { raw: "   ", country: "PT", shouldBeValid: false },
  { raw: "12345", country: "ES", shouldBeValid: false },
  { raw: "61234", country: "PT", shouldBeValid: false },
  { raw: "abc 612 345 678", country: "ES", shouldBeValid: false },
  { raw: "612-345-678-abc", country: "PT", shouldBeValid: false },
  { raw: "000000000", country: "ES", shouldBeValid: false },
  { raw: "111111111", country: "PT", shouldBeValid: false },
  { raw: "+34+34612345678", country: "ES", shouldBeValid: false },
  { raw: "612#345$678", country: "ES", shouldBeValid: false },
];

let failed = 0;
console.log(`Running ${testCases.length} phone validation & normalization tests...\n`);

for (const tc of testCases) {
  const valid = isValidPhone(tc.raw, tc.country);
  if (valid !== tc.shouldBeValid) {
    console.error(`FAIL [isValidPhone]: "${tc.raw}" (country: ${tc.country}) => Expected ${tc.shouldBeValid}, got ${valid}`);
    failed++;
  }

  if (tc.shouldBeValid && tc.expectedNormalized) {
    const normalized = normalizePhone(tc.raw, tc.country);
    if (normalized !== tc.expectedNormalized) {
      console.error(`FAIL [normalizePhone]: "${tc.raw}" (country: ${tc.country}) => Expected "${tc.expectedNormalized}", got "${normalized}"`);
      failed++;
    }
  }
}

if (failed === 0) {
  console.log(`ALL ${testCases.length} TESTS PASSED SUCCESSFULLY!`);
  process.exit(0);
} else {
  console.error(`\n${failed} tests failed!`);
  process.exit(1);
}

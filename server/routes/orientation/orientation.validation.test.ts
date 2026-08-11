import { describe, expect, it } from "vitest";
import { createOrientationBookingSchema } from "./orientation.validation.js";

describe("createOrientationBookingSchema", () => {
  it("accepts an approved slot and optional WhatsApp number", () => {
    expect(
      createOrientationBookingSchema.parse({
        slotId: "2026-09-12",
        whatsAppNumber: "+234 800 000 0000",
      }),
    ).toEqual({
      slotId: "2026-09-12",
      whatsAppNumber: "+234 800 000 0000",
    });
  });

  it("rejects dates that are not configured orientation slots", () => {
    expect(() =>
      createOrientationBookingSchema.parse({ slotId: "2026-09-20" }),
    ).toThrow();
  });
});

import { describe, expect, it } from "vitest";
import { getVerificationPageURL } from "../verification";

describe("getVerificationPageURL", () => {
  it("trims and safely encodes the email address", () => {
    expect(getVerificationPageURL("  learner+one@example.com ")).toBe(
      "/verify-email?email=learner%2Bone%40example.com",
    );
  });
});

import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

const valid = {
  name: "Sara Ali",
  email: "sara@example.com",
  message: "I'd like to talk about a Flutter role.",
};

describe("contact form rules", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "sara@" }).success).toBe(false);
  });
  it("rejects a missing name and a too-short message", () => {
    expect(contactSchema.safeParse({ ...valid, name: " " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "Hi" }).success).toBe(false);
  });
});

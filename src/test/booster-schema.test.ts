import { describe, expect, it } from "vitest";
import { boosterRequestSchema } from "@/lib/booster-schema";

const valid = { id: "ec340ada-5f4d-4b54-8916-8c8fbe124892", name: "Анна", contact: "client@example.com", task: "Підготувати позиціонування власної практики", program: "create", consent: true, website: "" };
describe("booster request validation", () => {
  it("requires a concrete task", () => {
    expect(boosterRequestSchema.safeParse({ ...valid, task: "" }).success).toBe(false);
    expect(boosterRequestSchema.safeParse(valid).success).toBe(true);
  });
  it("accepts email and Telegram but not arbitrary contact text", () => {
    expect(boosterRequestSchema.safeParse({ ...valid, contact: "@anna_client" }).success).toBe(true);
    expect(boosterRequestSchema.safeParse({ ...valid, contact: "not a contact" }).success).toBe(false);
  });
  it("requires consent and rejects honeypot submissions", () => {
    expect(boosterRequestSchema.safeParse({ ...valid, consent: false }).success).toBe(false);
    expect(boosterRequestSchema.safeParse({ ...valid, website: "spam" }).success).toBe(false);
  });
});
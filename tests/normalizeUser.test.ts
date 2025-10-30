import { describe, it, expect } from "vitest";
import { normalizeUser, type NormalizedUser } from "../src/normalizeUser";

describe("normalizeUser (baseline)", () => {
  it("normaliza id, email y fecha ISO", () => {
    const input = { id: "42", email: "USER@EXAMPLE.com", createdAt: "2021-01-02T03:04:05Z" };
    const out = normalizeUser(input);
    expect(out.id).toBe(42);
    expect(out.email).toBe("user@example.com");
    expect(out.createdAt).toBeInstanceOf(Date);
    expect(out.createdAt.toISOString()).toBe("2021-01-02T03:04:05.000Z");
  });

  it("acepta epoch en ms", () => {
    const epochMs = 1609556645000; // 2021-01-02T03:04:05.000Z
    const input = { id: 7, email: "a@b.io", createdAt: epochMs };
    const out = normalizeUser(input);
    expect(out.id).toBe(7);
    expect(out.email).toBe("a@b.io");
    expect(out.createdAt.toISOString()).toBe("2021-01-02T03:04:05.000Z");
  });

  it("rechaza email inválido", () => {
    const input = { id: 1, email: "not-an-email", createdAt: "2021-01-02" };
    expect(() => normalizeUser(input)).toThrowError();
  });

  it("maneja null/undefined", () => {
    expect(() => normalizeUser(null as unknown as Record<string, unknown>)).toThrowError();
    expect(() => normalizeUser(undefined as unknown as Record<string, unknown>)).toThrowError();
  });
});



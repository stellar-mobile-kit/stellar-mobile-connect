import { describe, it, expect } from "vitest";
import { parseSep7Uri, validateSep7Uri } from "../../src/sep7-tx";

describe("parser", () => {
  describe("parseSep7Uri", () => {
    it("should parse a transaction URI", () => {
      const result = parseSep7Uri("web+stellar:tx?xdr=AAAAAgAAAAg");

      expect(result.operation).toBe("tx");
      expect(result.params.xdr).toBe("AAAAAgAAAAg");
    });

    it("should parse a payment URI", () => {
      const result = parseSep7Uri("web+stellar:pay?destination=GABC123&amount=10");

      expect(result.operation).toBe("pay");
      expect(result.params.destination).toBe("GABC123");
      expect(result.params.amount).toBe("10");
    });

    it("should parse URI with multiple params", () => {
      const uri = "web+stellar:pay?destination=GABC123&amount=10&asset_code=USDC&asset_issuer=GAZAH";
      const result = parseSep7Uri(uri);

      expect(result.params.destination).toBe("GABC123");
      expect(result.params.amount).toBe("10");
      expect(result.params.asset_code).toBe("USDC");
      expect(result.params.asset_issuer).toBe("GAZAH");
    });

    it("should throw on invalid URI format", () => {
      expect(() => parseSep7Uri("invalid")).toThrow("Invalid SEP-0007 URI format");
    });

    it("should throw on unknown operation", () => {
      expect(() => parseSep7Uri("web+stellar:unknown?xdr=AAAA")).toThrow("Unknown operation: unknown");
    });
  });

  describe("validateSep7Uri", () => {
    it("should validate a valid transaction URI", () => {
      const result = validateSep7Uri("web+stellar:tx?xdr=AAAAAgAAAAg");

      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it("should validate a valid payment URI", () => {
      const result = validateSep7Uri("web+stellar:pay?destination=GABC1234567890");

      expect(result.valid).toBe(true);
    });

    it("should reject transaction without xdr", () => {
      const result = validateSep7Uri("web+stellar:tx?");

      expect(result.valid).toBe(false);
      expect(result.errors).toContain("Missing required parameter: xdr");
    });

    it("should reject payment without destination", () => {
      const result = validateSep7Uri("web+stellar:pay?amount=10");

      expect(result.valid).toBe(false);
      expect(result.errors).toContain("Missing required parameter: destination");
    });

    it("should reject asset without issuer", () => {
      const result = validateSep7Uri("web+stellar:pay?destination=GABC123&asset_code=USDC");

      expect(result.valid).toBe(false);
      expect(result.errors).toContain("asset_issuer required when asset_code is specified");
    });

    it("should reject memo without memo_type", () => {
      const result = validateSep7Uri("web+stellar:pay?destination=GABC123&memo=hello");

      expect(result.valid).toBe(false);
      expect(result.errors).toContain("memo_type required when memo is specified");
    });

    it("should reject invalid memo_type", () => {
      const result = validateSep7Uri(
        "web+stellar:pay?destination=GABC123&memo=hello&memo_type=invalid"
      );

      expect(result.valid).toBe(false);
      expect(result.errors.some((e: string) => e.includes("Invalid memo_type"))).toBe(true);
    });

    it("should reject msg over 300 characters", () => {
      const longMsg = "a".repeat(301);
      const result = validateSep7Uri(`web+stellar:tx?xdr=AAAA&msg=${longMsg}`);

      expect(result.valid).toBe(false);
      expect(result.errors).toContain("msg exceeds maximum length of 300 characters");
    });
  });
});
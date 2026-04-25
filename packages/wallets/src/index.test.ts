import { describe, it, expect } from "vitest";
import { getWallet, getAllWallets, buildDeepLink } from "../src/index";

describe("@smk/wallets", () => {
  describe("getAllWallets", () => {
    it("should return all wallets", () => {
      const wallets = getAllWallets();
      expect(wallets.length).toBeGreaterThan(0);
    });
  });

  describe("getWallet", () => {
    it("should return LOBSTR wallet", () => {
      const wallet = getWallet("lobstr");
      expect(wallet?.name).toBe("LOBSTR");
    });

    it("should return undefined for unknown wallet", () => {
      const wallet = getWallet("unknown");
      expect(wallet).toBeUndefined();
    });
  });

  describe("buildDeepLink", () => {
    it("should build deep link for LOBSTR", () => {
      const link = buildDeepLink("lobstr", "web+stellar:tx?xdr=test");
      expect(link).toContain("lobstr://");
    });

    it("should return null for unknown wallet", () => {
      const link = buildDeepLink("unknown", "web+stellar:tx?xdr=test");
      expect(link).toBeNull();
    });
  });
});
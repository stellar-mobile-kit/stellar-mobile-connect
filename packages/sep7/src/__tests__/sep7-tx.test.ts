import { describe, it, expect } from "vitest";
import { Sep7Tx } from "../../src/sep7-tx";
import { StellarNetwork } from "../../src/validate";

describe("Sep7Tx", () => {
  it("should build a transaction URI with required params", () => {
    const xdr = "AAAAAgAAAAg=";
    const uri = Sep7Tx.fromXdr(xdr).toString();

    expect(uri).toContain("web+stellar:tx");
    expect(uri).toContain("xdr=AAAAAgAAAAg");
  });

  it("should build a transaction URI with optional params", () => {
    const xdr = "AAAAAgAAAAg=";
    const uri = Sep7Tx.fromXdr(xdr, {
      msg: "Confirm payment",
      networkPassphrase: StellarNetwork.PUBLIC,
    }).toString();

    expect(uri).toContain("msg=");
    expect(uri).toContain("network_passphrase=");
  });

  it("should return operation type", () => {
    const sep7Tx = Sep7Tx.fromXdr("AAAAAgAAAAg");
    expect(sep7Tx.getOperation()).toBe("tx");
  });

  it("should return XDR", () => {
    const xdr = "AAAAAgAAAAg";
    const sep7Tx = Sep7Tx.fromXdr(xdr);
    expect(sep7Tx.getXdr()).toBe(xdr);
  });

  it("should handle callback URL", () => {
    const xdr = "AAAAAgAAAAg=";
    const uri = Sep7Tx.fromXdr(xdr, {
      callback: "https://myapp.com/callback",
    }).toString();

    expect(uri).toContain("callback=");
  });

  it("should handle origin domain", () => {
    const xdr = "AAAAAgAAAAg=";
    const uri = Sep7Tx.fromXdr(xdr, {
      originDomain: "myapp.com",
    }).toString();

    expect(uri).toContain("origin_domain=");
  });
});
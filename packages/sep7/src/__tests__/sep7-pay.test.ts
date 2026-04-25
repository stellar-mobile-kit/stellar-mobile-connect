import { describe, it, expect } from "vitest";
import { Sep7Pay } from "../../src/sep7-tx";

describe("Sep7Pay", () => {
  it("should build a payment URI with destination only", () => {
    const destination = "GABC1234567890";
    const uri = Sep7Pay.toAddress(destination).toString();

    expect(uri).toContain("web+stellar:pay");
    expect(uri).toContain("destination=GABC1234567890");
  });

  it("should build a payment URI with amount", () => {
    const uri = Sep7Pay.toAddress("GABC123...", {
      amount: "10.5",
    }).toString();

    expect(uri).toContain("amount=10.5");
  });

  it("should build a payment URI with asset", () => {
    const uri = Sep7Pay.toAddress("GABC123...", {
      amount: "100",
      assetCode: "USDC",
      assetIssuer: "GAZAH...",
    }).toString();

    expect(uri).toContain("asset_code=USDC");
    expect(uri).toContain("asset_issuer=GAZAH...");
  });

  it("should build a payment URI with memo", () => {
    const uri = Sep7Pay.toAddress("GABC123...", {
      memo: "tip",
      memoType: "text",
    }).toString();

    expect(uri).toContain("memo=tip");
    expect(uri).toContain("memo_type=text");
  });

  it("should return operation type", () => {
    const sep7Pay = Sep7Pay.toAddress("GABC123...");
    expect(sep7Pay.getOperation()).toBe("pay");
  });

  it("should return destination", () => {
    const destination = "GABC1234567890";
    const sep7Pay = Sep7Pay.toAddress(destination);
    expect(sep7Pay.getDestination()).toBe(destination);
  });

  it("should handle all params together", () => {
    const uri = Sep7Pay.toAddress("GABC123...", {
      amount: "50",
      assetCode: "XLM",
      memo: "1",
      memoType: "id",
    }).toString();

    expect(uri).toContain("amount=50");
    expect(uri).toContain("asset_code=XLM");
    expect(uri).toContain("memo=1");
    expect(uri).toContain("memo_type=id");
  });
});
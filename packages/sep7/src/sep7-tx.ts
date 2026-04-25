import type { Sep7TxOptions } from "./types";
import { encodeUriParams, decodeUriParams, validateXdr, validateNetworkPassphrase } from "./validate";

const STELLAR_URI_SCHEME = "web+stellar";

export class Sep7Tx {
  private xdr: string;
  private options: Sep7TxOptions;

  constructor(xdr: string, options: Sep7TxOptions) {
    this.xdr = xdr;
    this.options = options;
  }

  static fromXdr(xdr: string, options?: Partial<Sep7TxOptions>): Sep7Tx {
    return new Sep7Tx(xdr, {
      msg: options?.msg,
      networkPassphrase: options?.networkPassphrase ?? "Public Stellar Network",
      callback: options?.callback,
      originDomain: options?.originDomain,
      signature: options?.signature,
    });
  }

  toString(): string {
    const params: Record<string, string | undefined> = {
      xdr: this.xdr,
    };

    if (this.options.msg) {
      params.msg = this.options.msg;
    }

    if (this.options.networkPassphrase) {
      params.network_passphrase = this.options.networkPassphrase;
    }

    if (this.options.callback) {
      params.callback = this.options.callback;
    }

    if (this.options.originDomain) {
      params.origin_domain = this.options.originDomain;
    }

    if (this.options.signature) {
      params.signature = this.options.signature;
    }

    const queryString = encodeUriParams(params);
    return `${STELLAR_URI_SCHEME}:tx?${queryString}`;
  }

  getOperation(): "tx" | "pay" {
    return "tx";
  }

  getXdr(): string {
    return this.xdr;
  }
}

export class Sep7Pay {
  private destination: string;
  private options: {
    amount?: string;
    assetCode?: string;
    assetIssuer?: string;
    memo?: string;
    memoType?: "text" | "id" | "hash" | "return";
    networkPassphrase?: string;
    callback?: string;
    originDomain?: string;
    signature?: string;
  };

  constructor(
    destination: string,
    options: {
      amount?: string;
      assetCode?: string;
      assetIssuer?: string;
      memo?: string;
      memoType?: "text" | "id" | "hash" | "return";
      networkPassphrase?: string;
      callback?: string;
      originDomain?: string;
      signature?: string;
    }
  ) {
    this.destination = destination;
    this.options = options;
  }

  static toAddress(destination: string, options?: {
    amount?: string;
    assetCode?: string;
    assetIssuer?: string;
    memo?: string;
    memoType?: "text" | "id" | "hash" | "return";
    networkPassphrase?: string;
    callback?: string;
    originDomain?: string;
  }): Sep7Pay {
    return new Sep7Pay(destination, {
      amount: options?.amount,
      assetCode: options?.assetCode,
      assetIssuer: options?.assetIssuer,
      memo: options?.memo,
      memoType: options?.memoType,
      networkPassphrase: options?.networkPassphrase ?? "Public Stellar Network",
      callback: options?.callback,
      originDomain: options?.originDomain,
    });
  }

  toString(): string {
    const params: Record<string, string | undefined> = {
      destination: this.destination,
    };

    if (this.options.amount) {
      params.amount = this.options.amount;
    }

    if (this.options.assetCode) {
      params.asset_code = this.options.assetCode;
    }

    if (this.options.assetIssuer) {
      params.asset_issuer = this.options.assetIssuer;
    }

    if (this.options.memo) {
      params.memo = this.options.memo;
    }

    if (this.options.memoType) {
      params.memo_type = this.options.memoType;
    }

    if (this.options.networkPassphrase) {
      params.network_passphrase = this.options.networkPassphrase;
    }

    if (this.options.callback) {
      params.callback = this.options.callback;
    }

    if (this.options.originDomain) {
      params.origin_domain = this.options.originDomain;
    }

    if (this.options.signature) {
      params.signature = this.options.signature;
    }

    const queryString = encodeUriParams(params);
    return `${STELLAR_URI_SCHEME}:pay?${queryString}`;
  }

  getOperation(): "tx" | "pay" {
    return "pay";
  }

  getDestination(): string {
    return this.destination;
  }
}

export function parseSep7Uri(uri: string): {
  operation: "tx" | "pay";
  params: Record<string, string>;
} {
  const urlMatch = uri.match(/^web\+stellar:(\w+)\?(.*)$/);
  if (!urlMatch) {
    throw new Error("Invalid SEP-0007 URI format");
  }

  const operation = urlMatch[1] as "tx" | "pay";
  if (operation !== "tx" && operation !== "pay") {
    throw new Error(`Unknown operation: ${operation}`);
  }

  const params = decodeUriParams(urlMatch[2]);

  return { operation, params };
}

export function validateSep7Uri(uri: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  try {
    const parsed = parseSep7Uri(uri);

    if (parsed.operation === "tx") {
      if (!parsed.params.xdr) {
        errors.push("Missing required parameter: xdr");
      } else if (!validateXdr(parsed.params.xdr)) {
        errors.push("Invalid xdr: not valid base64 XDR");
      }
    }

    if (parsed.operation === "pay") {
      if (!parsed.params.destination) {
        errors.push("Missing required parameter: destination");
      }

      if (parsed.params.asset_code && !parsed.params.asset_issuer) {
        errors.push("asset_issuer required when asset_code is specified");
      }

      if (parsed.params.memo && !parsed.params.memo_type) {
        errors.push("memo_type required when memo is specified");
      }

      if (parsed.params.memo_type && !["text", "id", "hash", "return"].includes(parsed.params.memo_type)) {
        errors.push("Invalid memo_type: must be text, id, hash, or return");
      }
    }

    if (parsed.params.network_passphrase && !validateNetworkPassphrase(parsed.params.network_passphrase)) {
      errors.push("Invalid network_passphrase");
    }

    if (parsed.params.msg && parsed.params.msg.length > 300) {
      errors.push("msg exceeds maximum length of 300 characters");
    }
  } catch (e) {
    errors.push(`Failed to parse URI: ${e instanceof Error ? e.message : "Unknown error"}`);
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
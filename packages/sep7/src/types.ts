export type Sep7Operation = "tx" | "pay";

export interface Sep7Params {
  xdr?: string;
  destination?: string;
  amount?: string;
  asset_code?: string;
  asset_issuer?: string;
  memo?: string;
  memo_type?: "text" | "id" | "hash" | "return";
  callback?: string;
  msg?: string;
  network_passphrase?: string;
  origin_domain?: string;
  signature?: string;
}

export interface Sep7TxOptions {
  msg?: string;
  networkPassphrase?: string;
  callback?: string;
  originDomain?: string;
  signature?: string;
}

export interface Sep7PayOptions {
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

export interface Sep7Parsed {
  operation: Sep7Operation;
  params: Sep7Params;
}

export interface Sep7ValidationResult {
  valid: boolean;
  errors: string[];
}
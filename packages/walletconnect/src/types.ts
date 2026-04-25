import type { WalletMetadata } from "@smk/types";

export type StellarNetwork = "pubnet" | "testnet";

export interface WalletConnectConfig {
  projectId: string;
  metadata: WalletMetadata;
  network: StellarNetwork;
  logger?: "debug" | "info" | "warn" | "error";
  relayUrl?: string;
}

export interface WalletConnectSession {
  topic: string;
  pairingUri: string;
  metadata: WalletMetadata;
}

export interface SignXdrParams {
  xdr: string;
  networkPassphrase: string;
}

export interface SignAndSubmitXdrParams extends SignXdrParams {
  submit?: boolean;
}
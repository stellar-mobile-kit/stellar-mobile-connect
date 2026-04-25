export type StellarNetwork = "pubnet" | "testnet";

export type TransportMode = "deeplink" | "walletconnect" | "qr";

export interface AppMetadata {
  name: string;
  url: string;
  icon?: string;
}

export interface WalletMetadata {
  name: string;
  description: string;
  url: string;
  icons: string[];
}

export interface SignTransactionOptions {
  xdr: string;
  networkPassphrase: string;
  address?: string;
  fallbackUrl?: string;
}

export interface SignAndSubmitTransactionOptions extends SignTransactionOptions {
  submit?: boolean;
}

export interface SignedTransaction {
  xdr: string;
  hash?: string;
}

export interface WalletModule {
  id: string;
  name: string;
  icon?: string;
  homepage?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
}

export type WalletCapability = "sep0007" | "walletconnect" | "sso";

export interface WalletRegistryEntry {
  id: string;
  name: string;
  icon?: string;
  homepage: string;
  appStoreLink?: string;
  playStoreLink?: string;
  deepLinkScheme?: string;
  universalLink?: string;
  capabilities: WalletCapability[];
}

export interface StellarMobileKitConfig {
  network: StellarNetwork;
  walletConnectProjectId: string;
  appMeta: AppMetadata;
}

export interface WalletSession {
  address: string;
  publicKey: string;
  network: StellarNetwork;
  walletId: string;
  transportMode: TransportMode;
}

export type ConnectionStatus = "idle" | "connecting" | "connected" | "disconnected" | "error";

export interface WalletConnectSession {
  topic: string;
  pairingUri: string;
  metadata: WalletMetadata;
}

export const StellarNetworkLib = {
  PUBLIC: "pubnet" as StellarNetwork,
  TESTNET: "testnet" as StellarNetwork,
};
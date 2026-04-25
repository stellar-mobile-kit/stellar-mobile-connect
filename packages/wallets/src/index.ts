import type { WalletRegistryEntry, WalletCapability } from "@smk/types";

export interface WalletRegistryEntryExtended extends WalletRegistryEntry {
  deepLinkScheme?: string;
  universalLink?: string;
}

export const WALLET_REGISTRY: WalletRegistryEntryExtended[] = [
  {
    id: "lobstr",
    name: "LOBSTR",
    icon: "https://lobstr.co/icons/icon-192x192.png",
    homepage: "https://lobstr.co",
    appStoreLink: "https://apps.apple.com/app/lobstr-stellar-wallet/id1432067201",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.lobstr.app",
    deepLinkScheme: "lobstr://",
    universalLink: "https://lobstr.co/",
    capabilities: ["sep0007", "walletconnect"],
  },
  {
    id: "xbull",
    name: "xBull",
    icon: "https://xbull.app/favicon.ico",
    homepage: "https://xbull.app",
    appStoreLink: undefined,
    playStoreLink: undefined,
    deepLinkScheme: "xbull://",
    capabilities: ["sep0007"],
  },
  {
    id: "freighter",
    name: "Freighter",
    icon: "https://freighter.app/favicon.ico",
    homepage: "https://freighter.app",
    appStoreLink: undefined,
    playStoreLink: undefined,
    deepLinkScheme: "freighter://",
    capabilities: ["sep0007"],
  },
  {
    id: "rabet",
    name: "Rabet",
    icon: "https://rabet.io/favicon.ico",
    homepage: "https://rabet.io",
    appStoreLink: undefined,
    playStoreLink: undefined,
    deepLinkScheme: "rabet://",
    capabilities: ["sep0007"],
  },
];

export function getAllWallets(): WalletRegistryEntryExtended[] {
  return [...WALLET_REGISTRY];
}

export function getMobileWallets(): WalletRegistryEntryExtended[] {
  return WALLET_REGISTRY.filter(
    (w) => w.appStoreLink || w.playStoreLink
  );
}

export function getWalletConnectWallets(): WalletRegistryEntryExtended[] {
  return WALLET_REGISTRY.filter(
    (w) => w.capabilities.includes("walletconnect")
  );
}

export function getWallet(id: string): WalletRegistryEntryExtended | undefined {
  return WALLET_REGISTRY.find((w) => w.id === id);
}

export function buildDeepLink(walletId: string, uri: string): string | null {
  const wallet = getWallet(walletId);
  if (!wallet || !wallet.deepLinkScheme) {
    return null;
  }
  return `${wallet.deepLinkScheme}${encodeURIComponent(uri)}`;
}

export function buildUniversalLink(walletId: string, uri: string): string | null {
  const wallet = getWallet(walletId);
  if (!wallet || !wallet.universalLink) {
    return null;
  }
  return `${wallet.universalLink}${uri}`;
}
export const STELLAR_NAMESPACE = "stellar";

export const STELLAR_CHAINS = {
  pubnet: "stellar:pubnet",
  testnet: "stellar:testnet",
} as const;

export const STELLAR_METHODS = [
  "stellar_signXDR",
  "stellar_signAndSubmitXDR",
] as const;

export const STELLAR_EVENTS = [
  "accountsChanged",
] as const;

export const StellarNetwork = {
  PUBLIC: "pubnet",
  TESTNET: "testnet",
} as const;
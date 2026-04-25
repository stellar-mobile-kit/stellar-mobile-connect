export function encodeUriParams(params: Record<string, string | undefined>): string {
  const entries = Object.entries(params).filter(([_, value]) => value !== undefined);

  return entries
    .map(([key, value]) => {
      return `${encodeURIComponent(key)}=${encodeURIComponent(value!)}`;
    })
    .join("&");
}

export function decodeUriParams(queryString: string): Record<string, string> {
  const params: Record<string, string> = {};

  const pairs = queryString.split("&");
  for (const pair of pairs) {
    const [key, value] = pair.split("=").map(decodeURIComponent);
    params[key] = value;
  }

  return params;
}

const STELLAR_PUBLIC_KEY_REGEX = /^G[A-Z0-9]{55}$/;
const STELLAR_MUXED_ACCOUNT_REGEX = /^M[A-Z0-9]{35}$/;
const FEDERATED_ADDRESS_REGEX = /^[a-z0-9.*]{1,32}\*[a-z0-9.]{1,33}$/;

export function isValidStellarAddress(address: string): boolean {
  if (STELLAR_PUBLIC_KEY_REGEX.test(address)) {
    return true;
  }
  if (STELLAR_MUXED_ACCOUNT_REGEX.test(address)) {
    return true;
  }
  if (FEDERATED_ADDRESS_REGEX.test(address)) {
    return true;
  }
  return false;
}

const BASE64_REGEX = /^[A-Za-z0-9+/]+={0,2}$/;

export function validateXdr(xdr: string): boolean {
  if (!xdr || xdr.length < 10) {
    return false;
  }
  return BASE64_REGEX.test(xdr);
}

export function validateNetworkPassphrase(passphrase: string): boolean {
  const validPassphrases = [
    "Public Stellar Network",
    "Test SDF Network ; September 2015",
    "Testnet",
    "Pubnet",
  ];
  return validPassphrases.includes(passphrase);
}

export function validateMemoType(memoType: string): boolean {
  return ["text", "id", "hash", "return"].includes(memoType);
}

export const StellarNetwork = {
  PUBLIC: "Public Stellar Network",
  TESTNET: "Test SDF Network ; September 2015",
};
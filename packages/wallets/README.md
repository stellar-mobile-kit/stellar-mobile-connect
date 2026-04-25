# @smk/wallets

Wallet registry with deep link schemes, store URLs, and capability flags

## Install

```bash
npm install @smk/wallets
```

## Usage

```ts
import {
  getAllWallets,
  getMobileWallets,
  getWalletConnectWallets,
  getWallet,
  buildDeepLink,
  buildUniversalLink,
  WALLET_REGISTRY,
} from "@smk/wallets";
```

### Get All Wallets

```ts
const wallets = getAllWallets();
```

### Get Mobile Wallets Only

```ts
const mobileWallets = getMobileWallets();
```

### Get WalletConnect-Enabled Wallets

```ts
const wcWallets = getWalletConnectWallets();
```

### Get Specific Wallet

```ts
const lobstr = getWallet("lobstr");
```

### Build Deep Link

```ts
const deepLink = buildDeepLink("lobstr", "web+stellar:tx?xdr=AAAA...");
// → "lobstr://web+stellar:tx?xdr=AAAA..."
```

### Build Universal Link

```ts
const universalLink = buildUniversalLink("lobstr", "web+stellar:tx?xdr=AAAA...");
// → "https://lobstr.co/web+stellar:tx?xdr=AAAA..."
```

## Adding a New Wallet

To add a new wallet to the registry:

1. Add an entry to `WALLET_REGISTRY` in `src/index.ts`:

```ts
{
  id: "newwallet",
  name: "New Wallet",
  homepage: "https://newwallet.com",
  appStoreLink: "https://apps.apple.com/...",
  playStoreLink: "https://play.google.com/...",
  deepLinkScheme: "newwallet://",
  universalLink: "https://newwallet.co/",
  capabilities: ["sep0007", "walletconnect"],
}
```

2. Ensure the wallet supports the claimed capabilities
3. Add tests for the new wallet
4. Update documentation

## License

MIT — see [LICENSE](../../LICENSE)
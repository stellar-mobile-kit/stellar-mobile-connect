# @smk/walletconnect

WalletConnect v2 adapter for Stellar — persistent mobile wallet sessions

## Prerequisites

You need a free WalletConnect Project ID from https://cloud.walletconnect.com

## Install

```bash
npm install @smk/walletconnect @walletconnect/sign-client
```

## Stellar WalletConnect Namespace

| Property | Value |
|----------|-------|
| Namespace | `stellar` |
| Chain (mainnet) | `stellar:pubnet` |
| Chain (testnet) | `stellar:testnet` |
| Methods | `stellar_signXDR`, `stellar_signAndSubmitXDR` |
| Events | `accountsChanged` |

## Usage

### Initialize

```ts
import { initWalletConnect } from "@smk/walletconnect";

const { client, session, pairingUri } = await initWalletConnect({
  projectId: "YOUR_PROJECT_ID",
  metadata: {
    name: "My Stellar App",
    description: "My Stellar dApp",
    url: "https://myapp.com",
    icons: ["https://myapp.com/icon.png"],
  },
});
```

### Connect

```ts
// Get deep link to open wallet
const deepLink = session.namespace.stellar
  ? `lobstr://wc?uri=${session.topic}`
  : null;

// Or generate QR code for cross-device
const qrUri = pairingUri;
```

### Sign Transaction

```ts
import { requestSignXDR } from "@smk/walletconnect";

const signedXdr = await requestSignXDR(client, session.topic, {
  xdr: "AAAA...",
  networkPassphrase: "Public Stellar Network",
});
```

### Disconnect

```ts
import { disconnectWalletConnect } from "@smk/walletconnect";

await disconnectWalletConnect(client, session.topic);
```

## Session Persistence

WalletConnect v2 sessions are persistent and survive app restarts. On init, the SDK automatically restores any existing sessions.

## Note

LOBSTR is currently the only Stellar wallet with native mobile WalletConnect v2 support. Other wallets (xBull, Freighter, Rabet) support SEP-0007 via web but lack native mobile WalletConnect.

## License

MIT — see [LICENSE](../../LICENSE)
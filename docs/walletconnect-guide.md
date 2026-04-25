# WalletConnect v2 Guide

## What is WalletConnect v2?

[WalletConnect v2](https://docs.walletconnect.com/) is a decentralized Web3 messaging protocol that enables secure connections between dApps and wallets. For Stellar, it provides persistent session management and standardized signing methods.

This package implements the Stellar-specific namespace for WalletConnect v2.

## Prerequisites

You need a **WalletConnect Project ID**:

1. Go to [cloud.walletconnect.com](https://cloud.walletconnect.com)
2. Sign in / create account
3. Create a new project
4. Copy your Project ID

## Stellar Namespace

| Property | Value |
|----------|-------|
| Namespace | `stellar` |
| Chain (mainnet) | `stellar:pubnet` |
| Chain (testnet) | `stellar:testnet` |
| Required Chains | `["stellar:pubnet"]` or `["stellar:testnet"]` |
| Methods | `stellar_signXDR`, `stellar_signAndSubmitXDR` |
| Events | `accountsChanged` |

### Methods

#### `stellar_signXDR`

Sign a transaction XDR without submitting.

```typescript
// Request
{
  chainId: "stellar:pubnet",
  method: "stellar_signXDR",
  params: {
    xdr: "AAAA...", // base64 transaction envelope
    networkPassphrase: "Public Stellar Network",
  }
}

// Response
{
  xdr: "AAAA...", // base64 signed transaction envelope
}
```

#### `stellar_signAndSubmitXDR`

Sign and submit a transaction to the network.

```typescript
// Request
{
  chainId: "stellar:pubnet",
  method: "stellar_signAndSubmitXDR",
  params: {
    xdr: "AAAA...",
    networkPassphrase: "Public Stellar Network",
  }
}

// Response
{
  xdr: "AAAA...", // signed
  hash: "abc123...", // transaction hash
}
```

### Events

#### `accountsChanged`

Emitted when the wallet's connected account changes.

```typescript
{
  event: "accountsChanged",
  params: {
    accounts: ["GABC123..."],
  }
}
```

## Using @smk/walletconnect

Install:

```bash
npm install @smk/walletconnect @walletconnect/sign-client
```

### Initialize

```typescript
import { initWalletConnect, StellarNetwork } from "@smk/walletconnect";

const { client, session, pairingUri } = await initWalletConnect({
  projectId: "YOUR_WC_PROJECT_ID",
  metadata: {
    name: "My Stellar App",
    description: "My Stellar dApp",
    url: "https://myapp.com",
    icons: ["https://myapp.com/icon.png"],
  },
  chains: ["stellar:pubnet"],
  methods: ["stellar_signXDR", "stellar_signAndSubmitXDR"],
});
```

### Connect

```typescript
// Get deep link to open wallet
const deepLink = session.namespace.stellar
  ? `${session.peer.metadata.url}?wc=${session.topic}`
  : null;

// Or generate QR code for cross-device
const qrUri = pairingUri;
```

### Sign Transaction

```typescript
import { requestSignXDR } from "@smk/walletconnect";

const signedXdr = await requestSignXDR(client, session.topic, {
  xdr: "AAAA...", // unsigned XDR
  networkPassphrase: "Public Stellar Network",
});
```

### Disconnect

```typescript
import { disconnectWalletConnect } from "@smk/walletconnect";

await disconnectWalletConnect(client, session.topic);
```

## Session Persistence

WalletConnect v2 sessions are persistent:

- Sessions survive app restarts
- Sessions survive device restarts
- Sessions expire only when manually disconnected or wallet initiates

To restore:

```typescript
// On app start, before connecting new
const sessions = client.find({ topic: existingTopic });
if (sessions.length > 0) {
  // Re-use existing session
}
```

## React Native Integration

The React Native SDK wraps this package:

```tsx
import { useStellarWallet } from "@stellar-mobile-kit/react-native";

function App() {
  const { connect, signTransaction, disconnect, pairingUri } = useStellarWallet();

  const handleConnect = async () => {
    // 1. Try deep link first
    await connect("lobstr");

    // 2. If wallet not installed, show QR
    if (pairingUri) {
      showQRCode(pairingUri);
    }
  };

  return <Button onPress={handleConnect} title="Connect Wallet" />;
}
```

## Flutter Integration

The Flutter SDK wraps this package:

```dart
import 'package:stellar_mobile_kit/stellar_mobile_kit.dart';

final kit = StellarMobileKit(config: StellarMobileKitConfig(
  network: StellarNetwork.pubnet,
  walletConnectProjectId: 'YOUR_PROJECT_ID',
));

await kit.init();
final session = await kit.connect(walletId: 'lobstr');
final signed = await session.signXDR(xdr: 'AAAA...');
```

## Error Handling

Common errors:

| Error | Cause | Solution |
|-------|-------|----------|
| `NO_CHAINS` | No chains requested | Include `stellar:pubnet` in chains |
| `NO_METHODS` | No methods requested | Include signing methods |
| `SESSION_EXPIRED` | Session outdated | Reconnect |
| `USER_REJECTED` | User denied | Handle rejection gracefully |

## Security Notes

1. **Verify chainId** before signing
2. **Show transaction details** to user before signing
3. **Don't auto-submit** without user confirmation (use `stellar_signXDR` not `stellar_signAndSubmitXDR`)
4. **Handle accountsChanged** to update UI

## Current Limitations

LOBSTR is the only Stellar wallet with:
- Native mobile app
- WalletConnect v2 support
- Full SEP-0007 compliance

Other wallets (xBull, Freighter, Rabet) support SEP-0007 via web, but lack native mobile WalletConnect.
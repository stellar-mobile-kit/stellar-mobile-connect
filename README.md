# Stellar Mobile Kit

[![npm version](https://img.shields.io/npm/v/@stellar-mobile-kit/react-native)](https://www.npmjs.com/package/@stellar-mobile-kit/react-native)
[![pub.dev version](https://img.shields.io/pub/v/stellar_mobile_kit)](https://pub.dev/packages/stellar_mobile_kit)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-brightgreen.svg)](https://github.com/anomalyco/stellar-mobile-kit/contribute)
[![Built on Stellar](https://img.shields.io/badge/Built%20on-Stellar-14B8E6.svg)](https://stellar.org)

The mobile WalletConnect Kit for Stellar — React Native & Flutter

## Why This Exists

[Stellar Wallets Kit](https://github.com/Creit-Tech/Stellar-Wallets-Kit) by Creit Tech is excellent for web/browser integrations, but it has zero mobile support. This kit fills that gap, bringing the same SEP-0007 and WalletConnect v2 functionality to React Native and Flutter mobile apps. We see this as complementary to Creit Tech's work, not competitive — same standards, same API patterns, just extended to mobile.

## Features

- React Native support (iOS + Android)
- Flutter support (iOS + Android)
- SEP-0007 URI builder (`tx` and `pay` operations)
- WalletConnect v2 session management
- Deep linking — opens wallet app directly on device
- QR code fallback for cross-device connections
- Wallet registry (LOBSTR, xBull, Freighter, Rabet)
- SEP-0043 compliant interfaces
- Fully typed TypeScript / Dart
- Modular — use only the packages you need

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Your Mobile dApp                      │
│              React Native  │  Flutter                    │
└──────────────┬─────────────┴──────────────┬─────────────┘
               │                            │
┌──────────────▼─────────────┐ ┌────────────▼─────────────┐
│  @stellar-mobile-kit/      │ │  stellar_mobile_kit       │
│      react-native          │ │      (Flutter SDK)        │
└──────────────┬─────────────┘ └────────────┬─────────────┘
               │                            │
┌──────────────▼────────────────────────────▼─────────────┐
│              Core Packages  (platform-agnostic)          │
│  @smk/sep7 │ @smk/walletconnect │ @smk/wallets │ @smk/qr│
└──────────────────────────────┬──────────────────────────┘
                               │
          ┌────────────────────┼────────────────────┐
          ▼                    ▼                    ▼
   Deep Link             QR Code            WalletConnect v2
  (same device)       (cross-device)       (persistent session)
          │                    │                    │
          └────────────────────┼────────────────────┘
                               ▼
                    ┌───────���─────────────┐
                    │   Stellar Wallets   │
                    │  LOBSTR │ xBull     │
                    │  Freighter │ Rabet  │
                    └─────────────────────┘
```

## Packages

| Package | Description | npm |
|---|---|---|
| `@smk/types` | Shared TypeScript interfaces (SEP-0043) | [![npm](https://img.shields.io/npm/v/@smk/types)](https://www.npmjs.com/package/@smk/types) |
| `@smk/sep7` | SEP-0007 URI builder (`tx` + `pay`) | [![npm](https://img.shields.io/npm/v/@smk/sep7)](https://www.npmjs.com/package/@smk/sep7) |
| `@smk/wallets` | Wallet registry + deep link builder | [![npm](https://img.shields.io/npm/v/@smk/wallets)](https://www.npmjs.com/package/@smk/wallets) |
| `@smk/walletconnect` | WalletConnect v2 session manager | [![npm](https://img.shields.io/npm/v/@smk/walletconnect)](https://www.npmjs.com/package/@smk/walletconnect) |
| `@smk/qr` | QR code encoder for SEP-0007 URIs | [![npm](https://img.shields.io/npm/v/@smk/qr)](https://www.npmjs.com/package/@smk/qr) |
| `@stellar-mobile-kit/react-native` | React Native SDK | [![npm](https://img.shields.io/npm/v/@stellar-mobile-kit/react-native)](https://www.npmjs.com/package/@stellar-mobile-kit/react-native) |
| `stellar_mobile_kit` | Flutter/Dart SDK | [![pub.dev](https://img.shields.io/pub/v/stellar_mobile_kit)](https://pub.dev/packages/stellar_mobile_kit) |

## Quick Start — React Native

```bash
npm install @stellar-mobile-kit/react-native
```

```tsx
// App.tsx
import { StellarMobileKitProvider, StellarNetwork } from "@stellar-mobile-kit/react-native";

export default function App() {
  return (
    <StellarMobileKitProvider config={{
      network: StellarNetwork.PUBLIC,
      walletConnectProjectId: "YOUR_WC_PROJECT_ID",
      appMeta: {
        name: "My Stellar App",
        url: "https://myapp.com",
      },
    }}>
      <YourApp />
    </StellarMobileKitProvider>
  );
}

// WalletConnect.tsx
import { useStellarWallet } from "@stellar-mobile-kit/react-native";

function ConnectButton() {
  const { connect, address, status } = useStellarWallet();

  return (
    <Button
      onPress={() => connect("lobstr")}
      title={address ? `Connected: ${address.slice(0, 8)}...` : "Connect LOBSTR"}
      disabled={status === "connecting"}
    />
  );
}
```

## Quick Start — Flutter

```yaml
# pubspec.yaml
dependencies:
  stellar_mobile_kit: ^0.1.0
```

```dart
import 'package:stellar_mobile_kit/stellar_mobile_kit.dart';

final kit = StellarMobileKit(
  config: StellarMobileKitConfig(
    network: StellarNetwork.pubnet,
    walletConnectProjectId: 'YOUR_WC_PROJECT_ID',
  ),
);

await kit.init();
final session = await kit.connect(walletId: 'lobstr');
```

## SEP-0007 Quick Reference

```ts
import { Sep7Tx, Sep7Pay } from "@smk/sep7";

// Request to sign a transaction
const uri = Sep7Tx.fromXdr(xdrString, {
  msg: "Confirm your payment",
  networkPassphrase: StellarNetwork.PUBLIC,
}).toString();
// → "web+stellar:tx?xdr=...&msg=Confirm+your+payment"

// Request a payment
const payUri = Sep7Pay.toAddress("GDEST...", {
  amount: "10",
  assetCode: "USDC",
  assetIssuer: "GCENTER...",
  memo: "tip",
  memoType: "text",
}).toString();
// → "web+stellar:pay?destination=GDEST...&amount=10&..."
```

## Supported Wallets

| Wallet | Mobile App | SEP-0007 | WalletConnect v2 | Deep Link |
|---|---|---|---|---|
| LOBSTR | iOS + Android | Yes | Yes | `lobstr://wc` |
| xBull | Extension only | Yes | Yes (via web) | — |
| Freighter | Extension only | Yes | No | — |
| Rabet | Extension only | Yes | No | — |

> **Note:** LOBSTR is currently the only Stellar wallet with a native mobile app and WalletConnect v2 support. The kit is architected to onboard new mobile wallets as the ecosystem grows.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for setup instructions and contribution guidelines. We welcome PRs — check for the `good first issue` label.

This project follows the [Stellar SEP](https://github.com/stellar/stellar-protocol/tree/master/ecosystem/sep-0007) standards.

## Roadmap

- [ ] Phase 1 — Core packages + React Native SDK (`@smk/sep7`, `@smk/wallets`, `@smk/walletconnect`, `@smk/qr`, `@stellar-mobile-kit/react-native`)
- [ ] Phase 2 — Flutter SDK (`stellar_mobile_kit`)
- [ ] Phase 3 — Demo apps + docs site
- [ ] Phase 4 — Hardware wallet support (Ledger via BLE)
- [ ] Phase 5 — Passkey / biometric signing integration

## License

MIT — see [LICENSE](./LICENSE)
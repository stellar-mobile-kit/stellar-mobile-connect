# Architecture

## Overview

Stellar Mobile Kit is a monorepo containing platform-agnostic core packages and platform-specific SDKs. The architecture follows a layered approach where lower-level packages can be used independently.

```
┌─────────────────────────────────────────────────────────────┐
│                    Your Mobile dApp                          │
│              React Native   │   Flutter                      │
└──────────────┬──────────────┴─────────────┬─────────────────┘
               │                            │
┌──────────────▼──────────────────────────▼─────────────────┐
│              Platform SDKs (high-level API)                  │
│  @stellar-mobile-kit/react-native  │  stellar_mobile_kit     │
└──────────────────────────┬────────────────────────┬────────┘
                           │                          │
┌──────────────────────────▼──────────────────────────▼────────┐
│              Core Packages (platform-agnostic)                │
│  @smk/sep7  │  @smk/walletconnect  │  @smk/wallets │ @smk/qr│
└─────────────────────────────────┬───────────────────────────┘
                                   │
              ┌────────────────────┼────────────────────┐
              ▼                    ▼                    ▼
       Deep Link             QR Code           WalletConnect v2
     (same device)        (cross-device)    (persistent session)
              │                    │                    │
              └────────────────────┼────────────────────┘
                                   ▼
                        ┌─────────────────────┐
                        │   Stellar Wallets    │
                        │  LOBSTR │ xBull      │
                        │ Freighter │ Rabet    │
                        └─────────────────────┘
```

## Package Responsibilities

### Core Packages (`packages/`)

| Package | Responsibility |
|---------|----------------|
| `@smk/types` | Shared TypeScript interfaces (SEP-0043 compliant). Defines `StellarNetwork`, `WalletModule`, `SignTransactionOptions`, `StellarMobileKitConfig`, `TransportMode`. |
| `@smk/sep7` | SEP-0007 URI builder. `Sep7Tx` for transaction signing requests, `Sep7Pay` for payment requests. Handles URI parsing and validation. |
| `@smk/wallets` | Wallet registry with deep link schemes. Provides `getAllWallets()`, `getMobileWallets()`, `buildDeepLink()`. |
| `@smk/walletconnect` | WalletConnect v2 adapter. Manages sessions, handles `stellar_signXDR` method. |
| `@smk/qr` | QR code encoder for SEP-0007 URIs. Provides `encodeToDataUrl`, `encodeToSvg`, `encodeToTerminal`. |

### Platform SDKs (`sdks/`)

| SDK | Responsibility |
|-----|----------------|
| `@stellar-mobile-kit/react-native` | React Native integration. `StellarMobileKitProvider` + hooks (`useStellarWallet`, `useStellarWalletConnect`). Wraps core packages with React context. |
| `stellar_mobile_kit` | Flutter SDK. `StellarMobileKit` class, `Sep7Tx` / `Sep7Pay` Dart equivalents. Mirrors React Native API. |

## Connection Flows

### 1. Deep Link (Same Device)

When the wallet app is installed on the same device:

```
1. User taps "Connect LOBSTR"
2. dApp builds SEP-0007 URI: web+stellar:tx?xdr=...
3. dApp opens: Linking.openURL("lobstr:wc?uri=...")
4. LOBSTR opens, user approves
5. LOBSTR redirects back with signed XDR in callback
```

### 2. QR Code (Cross-Device)

When using a different device or wallet not installed:

```
1. User taps "Connect LOBSTR" (wallet not installed)
2. dApp generates WalletConnect pairing URI
3. dApp renders QR code from pairing URI
4. User scans QR with wallet app on another device
5. Wallet connects, session established
```

### 3. WalletConnect v2 (Persistent Session)

For returning users with established sessions:

```
1. User opens dApp
2. SDK restores previous WalletConnect session
3. Session is valid → immediate access
4. Session expired → re-prompt for approval
```

## SEP Standards

This kit implements the following Stellar Ecosystem Proposals:

| SEP | Description |
|-----|-------------|
| [SEP-0007](https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0007.md) | Stellar URI scheme for wallet interactions |
| [SEP-0043](https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0043.md) | Wallet interface standard |
| [SEP-0024](https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0024.md) | Stellar Web Authentication (WalletConnect v2) |

## Design Decisions

### Why Modular?

Each core package can be used independently:

- `@smk/sep7` alone → generate SEP-0007 URIs for any wallet
- `@smk/wallets` alone → get wallet info, build deep links
- `@smk/walletconnect` alone → manage WalletConnect sessions

The SDKs combine all packages for convenience.

### Why Two SDKs?

React Native and Flutter have different ecosystems. Rather than trying to share code across platforms (which rarely works well), we mirror the API pattern so developers feel at home in either environment.

### Network Support

Both SDKs support:

- **Public network** (`pubnet`) — production Stellar network
- **Test network** (`testnet`) — Stellar test network (Future, Futurenet)

## Extending the Kit

To add support for a new wallet:

1. Add entry to `WALLET_REGISTRY` in `@smk/wallets`
2. Add wallet-specific handling if needed in `@smk/sep7`
3. Document in the wallet's README section
4. Add tests for new functionality

To add a new connection method:

1. Implement in the appropriate core package
2. Expose via the SDKs
3. Add to "Supported Wallets" table in documentation
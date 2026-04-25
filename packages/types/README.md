# @smk/types

Shared TypeScript interfaces for Stellar Mobile Kit — SEP-0043 compliant

## Install

```bash
npm install @smk/types
```

## Exports

This package re-exports SEP-0043 compliant interfaces used across the Stellar Mobile Kit ecosystem.

```typescript
import type {
  StellarNetwork,
  WalletModule,
  SignTransactionOptions,
  WalletRegistryEntry,
  StellarMobileKitConfig,
  TransportMode,
} from "@smk/types";
```

### Core Types

| Type | Description |
|------|-------------|
| `StellarNetwork` | Network identifier (`"pubnet"` / `"testnet"`) |
| `WalletModule` | Wallet module interface |
| `SignTransactionOptions` | Options for signing transactions |
| `WalletRegistryEntry` | Wallet registry entry |
| `StellarMobileKitConfig` | SDK configuration |
| `TransportMode` | Connection transport (`"deeplink"` / `"walletconnect"`) |

## SEP-0043

This package implements the [SEP-0043](https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0043.md) interface standard, same as Creit Tech's Stellar Wallets Kit — ensuring API compatibility across web and mobile.

## License

MIT — see [LICENSE](../../LICENSE)
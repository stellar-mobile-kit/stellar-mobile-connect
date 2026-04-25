# SEP-0007 Guide

## What is SEP-0007?

[SEP-0007](https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0007.md) defines a standardized URI scheme for Stellar wallet interactions. These URIs allow Stellar apps and websites to invoke wallet actions — signing transactions or requesting payments — with a single URL.

## URI Scheme

The base URI scheme is:

```
web+stellar:<operation>?<params>
```

Where `<operation>` is either `tx` (sign transaction) or `pay` (payment request).

## Operations

### 1. Sign Transaction (`tx`)

Used when you need a wallet to sign a transaction XDR.

```
web+stellar:tx?xdr=<base64_xdr>&msg=<human_message>&callback=<url>&network_passphrase=<passphrase>&origin_domain=<domain>&signature=<sig>
```

**Required params:**
- `xdr` — Base64-encoded transaction envelope

**Optional params:**
- `msg` — Human-readable message (max 300 characters)
- `callback` — URL for wallet to POST signed result
- `network_passphrase` — Network identifier (defaults to "Public Stellar Network")
- `origin_domain` — Origin domain for signature verification
- `signature` — ECDSA signature (must be last param)

### 2. Payment (`pay`)

Used when requesting a payment to a Stellar address.

```
web+stellar:pay?destination=<address>&amount=<amount>&asset_code=<code>&asset_issuer=<issuer>&memo=<memo>&memo_type=<type>&callback=<url>&network_passphrase=<passphrase>&origin_domain=<domain>&signature=<sig>
```

**Required params:**
- `destination` — Stellar account or federated address

**Optional params:**
- `amount` — Amount to send (as decimal string)
- `asset_code` — Asset code (e.g., "USDC", "XLM")
- `asset_issuer` — Asset issuer (required if asset_code set)
- `memo` — Transaction memo
- `memo_type` — Memo type: `text`, `id`, `hash`, `return`
- `callback` — URL for wallet to POST result
- `network_passphrase` — Network identifier
- `origin_domain` — Origin domain for signature verification
- `signature` — ECDSA signature (must be last param)

## Using @smk/sep7

Install:

```bash
npm install @smk/sep7
```

### Building a Transaction URI

```ts
import { Sep7Tx, StellarNetwork } from "@smk/sep7";

const uri = Sep7Tx.fromXdr("AAAA...", {
  msg: "Confirm your payment",
  networkPassphrase: StellarNetwork.PUBLIC,
}).toString();

// Result: web+stellar:tx?xdr=AAAA...&msg=Confirm+your+payment&network_passphrase=Public+Stellar+Network
```

### Building a Payment URI

```ts
import { Sep7Pay } from "@smk/sep7";

const uri = Sep7Pay.toAddress("GABC123...", {
  amount: "10",
  assetCode: "USDC",
  assetIssuer: "GAZAH...",
  memo: "tip",
  memoType: "text",
}).toString();

// Result: web+stellar:pay?destination=GABC123...&amount=10&asset_code=USDC&asset_issuer=GAZAH...&memo=tip&memo_type=text
```

### Parsing a URI

```ts
import { parseSep7Uri } from "@smk/sep7";

const parsed = parseSep7Uri("web+stellar:tx?xdr=AAAA...");

console.log(parsed.operation); // "tx"
console.log(parsed.params.xdr); // "AAAA..."
```

### Validating a URI

```ts
import { validateSep7Uri } from "@smk/sep7";

const result = validateSep7Uri("web+stellar:pay?destination=invalid");

if (!result.valid) {
  console.log(result.errors); // ["Invalid destination: not a valid Stellar address"]
}
```

## Opening a Wallet

### Deep Link

On mobile, you can open the wallet app directly:

```typescript
import { Linking } from "react-native";
import { buildDeepLink } from "@smk/wallets";

const deepLink = buildDeepLink("lobstr", "web+stellar:tx?xdr=...");
await Linking.openURL(deepLink);
// Opens: lobstr://web+stellar:tx?xdr=...
```

### Universal Link

Some wallets support universal links:

```typescript
const universalLink = buildUniversalLink("lobstr", "web+stellar:tx?xdr=...");
// Opens LOBSTR web wallet: https://lobstr.co/web+stellar:tx?xdr=...
```

## Parameter Reference

| Parameter | Operation | Required | Description |
|-----------|-----------|----------|-------------|
| `xdr` | `tx` | Yes | Base64 XDR TransactionEnvelope |
| `destination` | `pay` | Yes | Stellar account or federated address |
| `amount` | `pay` | No | Amount to send |
| `asset_code` | `pay` | No | Asset code (e.g., USDC) |
| `asset_issuer` | `pay` | No | Required if asset_code set |
| `memo` | `pay` | No | Transaction memo |
| `memo_type` | `pay` | No | `text` / `id` / `hash` / `return` |
| `callback` | both | No | URL wallet POSTs signed result |
| `msg` | both | No | Human-readable message (max 300 chars) |
| `network_passphrase` | both | No | Defaults to public network |
| `origin_domain` | both | No | For signature verification |
| `signature` | both | No | Always last in URI |

## Security Notes

1. **Always validate inputs** before building URIs
2. **Use origin_domain + signature** for authenticity verification
3. **Never trust callback URLs** without signature verification
4. **Limit msg length** to 300 characters per spec

## Supported Wallets

See [Supported Wallets](../README.md#supported-wallets) for current wallet support.
# @smk/sep7

SEP-0007 URI builder for Stellar — build `tx` and `pay` URIs in one line

## Install

```bash
npm install @smk/sep7
```

## What is SEP-0007?

[SEP-0007](https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0007.md) defines a standardized URI scheme for Stellar wallet interactions. These URIs allow Stellar apps and websites to invoke wallet actions — signing transactions or requesting payments — with a single URL.

## Usage

### Building a Transaction URI

```ts
import { Sep7Tx, StellarNetwork } from "@smk/sep7";

const uri = Sep7Tx.fromXdr("AAAA...", {
  msg: "Confirm your payment",
  networkPassphrase: StellarNetwork.PUBLIC,
}).toString();

// → "web+stellar:tx?xdr=AAAA...&msg=Confirm+your+payment&network_passphrase=Public+Stellar+Network"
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

// → "web+stellar:pay?destination=GABC123...&amount=10&asset_code=USDC&asset_issuer=GAZAH...&memo=tip&memo_type=text"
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

## SEP-0007 Parameter Reference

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

## License

MIT — see [LICENSE](../../LICENSE)
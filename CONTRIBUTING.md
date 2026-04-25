# Contributing to Stellar Mobile Kit

Thank you for your interest in contributing! Stellar Mobile Kit is a community-driven open-source project, and we welcome contributions from developers of all skill levels.

## Prerequisites

- **Node.js** 20+
- **pnpm** 9+
- **Dart** 3.3+ (for Flutter SDK development)

## Setup

```bash
# Clone the repository
git clone https://github.com/anomalyco/stellar-mobile-kit
cd stellar-mobile-kit

# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run tests
pnpm test

# Type check
pnpm typecheck
```

## Monorepo Structure

```
stellar-mobile-kit/
├── packages/           # Core platform-agnostic packages
│   ├── types/         # @smk/types - SEP-0043 interfaces
│   ├── sep7/         # @smk/sep7 - SEP-0007 URI builder
│   ├── wallets/      # @smk/wallets - Wallet registry
│   ├── walletconnect/ # @smk/walletconnect - WalletConnect v2
│   └── qr/           # @smk/qr - QR code encoder
├── sdks/              # Platform-specific SDKs
│   ├── react-native/  # @stellar-mobile-kit/react-native
│   └── flutter/      # stellar_mobile_kit
└── examples/          # Demo applications
```

## Adding a New Wallet

To add a new wallet to the registry, see the `@smk/wallets` package documentation. You'll need to add an entry to `WALLET_REGISTRY` with:

- `id` — unique identifier (e.g., `lobstr`, `freighter`)
- `name` — display name
- `homepage` — wallet website
- `appStoreLink` / `playStoreLink` — mobile app links
- `deepLinkScheme` / `universalLink` — for opening the wallet
- `capabilities` — supported features (SEP-0007, WalletConnect v2, etc.)

## PR Checklist

Before submitting a pull request, ensure:

- [ ] Tests pass (`pnpm test`)
- [ ] Types check (`pnpm typecheck`)
- [ ] New functionality has tests
- [ ] READMEs updated if API changed
- [ ] Follows Stellar SEP standards where applicable
- [ ] Code follows project conventions (see `.prettierrc`, `.eslintrc.js`)

## Issue Labels

We use labels to help you find issues to work on:

- `good first issue` — beginner-friendly tasks
- `wallet:lobstr`, `wallet:new` — wallet-specific work
- `platform:rn`, `platform:flutter` — platform-specific work
- `core` — core package development
- `docs` — documentation improvements

## Code of Conduct

This project is governed by the [Contributor Covenant Code of Conduct](https://www.contributor-covenant.org). By participating, you are expected to uphold this code.

## License

MIT — see [LICENSE](./LICENSE)
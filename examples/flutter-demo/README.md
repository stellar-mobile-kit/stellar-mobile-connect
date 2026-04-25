# Flutter Demo

A bare Flutter app demonstrating `StellarMobileKit` from the `stellar_mobile_kit` package.

## Prerequisites

- Dart 3.3+
- Flutter SDK

## Setup

```bash
# Get dependencies
flutter pub get
```

## Running

```bash
# iOS simulator
flutter run -d "iPhone 15"

# Android emulator
flutter run -d "android"
```

## What It Demonstrates

1. Initializing `StellarMobileKit` with config
2. Using `connect(walletId: 'lobstr')` to connect to LOBSTR wallet
3. Building SEP-0007 URIs with `Sep7Tx` and `Sep7Pay`
4. Transaction signing

## Code

See [StellarMobileKit docs](../sdks/flutter/README.md) for full API reference.
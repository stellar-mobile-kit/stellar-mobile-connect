# React Native Demo

A bare React Native app demonstrating `useStellarWallet()` hook from `@stellar-mobile-kit/react-native`.

## Prerequisites

- Node.js 20+
- React Native CLI installed
- iOS Simulator or Android emulator

## Setup

```bash
# Install dependencies
npm install
# or
yarn install
```

## Running

```bash
# iOS
npm run ios

# Android
npm run android
```

## What It Demonstrates

1. Using `StellarMobileKitProvider` to wrap the app
2. Using `useStellarWallet` hook to connect to LOBSTR
3. Deep link fallback to QR code when wallet not installed
4. Transaction signing with SEP-0007

## Code

See [StellarMobileKitProvider docs](../sdks/react-native/README.md) for full API reference.
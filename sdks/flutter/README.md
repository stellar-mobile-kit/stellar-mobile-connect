# stellar_mobile_kit

Flutter SDK for Stellar wallet connections — iOS & Android

## Install

```yaml
# pubspec.yaml
dependencies:
  stellar_mobile_kit: ^0.1.0
```

## Setup

```dart
import 'package:stellar_mobile_kit/stellar_mobile_kit.dart';

final kit = StellarMobileKit(
  config: StellarMobileKitConfig(
    network: StellarNetwork.pubnet,
    walletConnectProjectId: 'YOUR_PROJECT_ID',
    appMeta: AppMetadata(
      name: 'My Stellar App',
      url: 'https://myapp.com',
    ),
  ),
);
```

## Usage

```dart
await kit.init();
final session = await kit.connect(walletId: 'lobstr');
```

## API

See [API Reference](https://pub.dev/packages/stellar_mobile_kit) for full documentation.

## Note

This SDK mirrors the React Native SDK API as closely as possible — developers working in both ecosystems will find the concepts identical.

## License

MIT — see [LICENSE](../../LICENSE)
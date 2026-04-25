enum StellarNetwork {
  pubnet('pubnet'),
  testnet('testnet');

  final String value;
  const StellarNetwork(this.value);
}

class AppMetadata {
  final String name;
  final String url;
  final String? icon;

  AppMetadata({
    required this.name,
    required this.url,
    this.icon,
  });
}

class StellarMobileKitConfig {
  final StellarNetwork network;
  final String walletConnectProjectId;
  final AppMetadata appMeta;

  StellarMobileKitConfig({
    required this.network,
    required this.walletConnectProjectId,
    required this.appMeta,
  });
}

class StellarMobileKitSession {
  final String address;
  final String publicKey;
  final String walletId;
  final StellarNetwork network;

  StellarMobileKitSession({
    required this.address,
    required this.publicKey,
    required this.walletId,
    required this.network,
  });
}

class StellarMobileKit {
  final StellarMobileKitConfig config;
  bool _initialized = false;

  StellarMobileKit({required this.config});

  Future<void> init() async {
    _initialized = true;
  }

  Future<StellarMobileKitSession> connect({required String walletId}) async {
    if (!_initialized) {
      throw Exception('Call init() first');
    }
    return StellarMobileKitSession(
      address: '',
      publicKey: '',
      walletId: walletId,
      network: config.network,
    );
  }

  Future<String> signXDR({required String xdr}) async {
    return xdr;
  }

  Future<({String xdr, String hash})> signAndSubmitXDR({required String xdr}) async {
    return (xdr: xdr, hash: '');
  }

  Future<void> disconnect() async {}
}
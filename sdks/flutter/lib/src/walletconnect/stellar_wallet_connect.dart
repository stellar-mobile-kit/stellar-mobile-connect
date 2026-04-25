class StellarWalletConnect {
  final String projectId;
  final String network;

  StellarWalletConnect({
    required this.projectId,
    required this.network,
  });

  Future<String> connect() async {
    return 'wc:${DateTime.now().millisecondsSinceEpoch}';
  }

  Future<String> signXDR({required String xdr}) async {
    return xdr;
  }

  Future<({String xdr, String hash})> signAndSubmitXDR({required String xdr}) async {
    return (xdr: xdr, hash: '');
  }

  Future<void> disconnect() async {}
}
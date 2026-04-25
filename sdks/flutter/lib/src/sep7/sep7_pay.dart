class Sep7Pay {
  final String destination;
  final String? amount;
  final String? assetCode;
  final String? assetIssuer;
  final String? memo;
  final String? memoType;
  final String? networkPassphrase;
  final String? callback;
  final String? originDomain;

  Sep7Pay._({
    required this.destination,
    this.amount,
    this.assetCode,
    this.assetIssuer,
    this.memo,
    this.memoType,
    this.networkPassphrase,
    this.callback,
    this.originDomain,
  });

  factory Sep7Pay.toAddress(String destination, {
    String? amount,
    String? assetCode,
    String? assetIssuer,
    String? memo,
    String? memoType,
  }) {
    return Sep7Pay._(
      destination: destination,
      amount: amount,
      assetCode: assetCode,
      assetIssuer: assetIssuer,
      memo: memo,
      memoType: memoType,
      networkPassphrase: 'Public Stellar Network',
    );
  }

  @override
  String toString() {
    final params = <String>[];
    params.add('destination=$destination');
    if (amount != null) params.add('amount=$amount');
    if (assetCode != null) params.add('asset_code=$assetCode');
    if (assetIssuer != null) params.add('asset_issuer=$assetIssuer');
    if (memo != null) params.add('memo=${Uri.encodeFull(memo!)}');
    if (memoType != null) params.add('memo_type=$memoType');
    if (networkPassphrase != null) params.add('network_passphrase=${Uri.encodeFull(networkPassphrase!)}');
    if (callback != null) params.add('callback=${Uri.encodeFull(callback!)}');
    if (originDomain != null) params.add('origin_domain=${Uri.encodeFull(originDomain!)}');
    return 'web+stellar:pay?${params.join('&')}';
  }
}
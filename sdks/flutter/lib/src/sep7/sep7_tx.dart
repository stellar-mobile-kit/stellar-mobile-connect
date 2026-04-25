class Sep7Tx {
  final String xdr;
  final String? msg;
  final String? networkPassphrase;
  final String? callback;
  final String? originDomain;

  Sep7Tx._({
    required this.xdr,
    this.msg,
    this.networkPassphrase,
    this.callback,
    this.originDomain,
  });

  factory Sep7Tx.fromXdr(String xdr, {String? msg, String? networkPassphrase}) {
    return Sep7Tx._(
      xdr: xdr,
      msg: msg,
      networkPassphrase: networkPassphrase ?? 'Public Stellar Network',
    );
  }

  @override
  String toString() {
    final params = <String>[];
    params.add('xdr=$xdr');
    if (msg != null) Uri.encodeFull(msg!);
    if (networkPassphrase != null) params.add('network_passphrase=${Uri.encodeFull(networkPassphrase!)}');
    if (callback != null) params.add('callback=${Uri.encodeFull(callback!)}');
    if (originDomain != null) params.add('origin_domain=${Uri.encodeFull(originDomain!)}');
    return 'web+stellar:tx?${params.join('&')}';
  }
}
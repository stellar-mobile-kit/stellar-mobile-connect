class WalletEntry {
  final String id;
  final String name;
  final String? icon;
  final String homepage;
  final String? appStoreLink;
  final String? playStoreLink;
  final String? deepLinkScheme;
  final String? universalLink;
  final List<String> capabilities;

  WalletEntry({
    required this.id,
    required this.name,
    this.icon,
    required this.homepage,
    this.appStoreLink,
    this.playStoreLink,
    this.deepLinkScheme,
    this.universalLink,
    required this.capabilities,
  });
}

class WalletRegistry {
  static final List<WalletEntry> wallets = [
    WalletEntry(
      id: 'lobstr',
      name: 'LOBSTR',
      homepage: 'https://lobstr.co',
      appStoreLink: 'https://apps.apple.com/app/lobstr-stellar-wallet/id1432067201',
      playStoreLink: 'https://play.google.com/store/apps/details?id=com.lobstr.app',
      deepLinkScheme: 'lobstr://',
      universalLink: 'https://lobstr.co/',
      capabilities: ['sep0007', 'walletconnect'],
    ),
    WalletEntry(
      id: 'xbull',
      name: 'xBull',
      homepage: 'https://xbull.app',
      deepLinkScheme: 'xbull://',
      capabilities: ['sep0007'],
    ),
    WalletEntry(
      id: 'freighter',
      name: 'Freighter',
      homepage: 'https://freighter.app',
      deepLinkScheme: 'freighter://',
      capabilities: ['sep0007'],
    ),
    WalletEntry(
      id: 'rabet',
      name: 'Rabet',
      homepage: 'https://rabet.io',
      deepLinkScheme: 'rabet://',
      capabilities: ['sep0007'],
    ),
  ];

  static List<WalletEntry> getAll() => wallets;

  static List<WalletEntry> getMobile() =>
      wallets.where((w) => w.appStoreLink != null || w.playStoreLink != null).toList();

  static List<WalletEntry> getWalletConnect() =>
      wallets.where((w) => w.capabilities.contains('walletconnect')).toList();

  static WalletEntry? getById(String id) =>
      wallets.where((w) => w.id == id).firstOrNull;

  static String? buildDeepLink(String walletId, String uri) {
    final wallet = getById(walletId);
    if (wallet?.deepLinkScheme == null) return null;
    return '${wallet!.deepLinkScheme}${Uri.encodeComponent(uri)}';
  }
}
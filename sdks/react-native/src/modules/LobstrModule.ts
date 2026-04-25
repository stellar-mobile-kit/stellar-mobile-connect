export class LobstrModule {
  static async openDeepLink(uri: string): Promise<void> {
    const { Linking } = require("react-native");
    const deepLink = `lobstr://${encodeURIComponent(uri)}`;
    await Linking.openURL(deepLink);
  }

  static async isInstalled(): Promise<boolean> {
    const { Linking } = require("react-native");
    try {
      const url = await Linking.getInitialURL();
      return url?.startsWith("lobstr://") ?? false;
    } catch {
      return false;
    }
  }
}
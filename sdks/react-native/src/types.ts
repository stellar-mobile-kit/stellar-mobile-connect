export type ConnectionStatus = "idle" | "connecting" | "connected" | "disconnected" | "error";

export interface WalletSession {
  address: string;
  publicKey: string;
  network: string;
  walletId: string;
  transportMode: "deeplink" | "walletconnect" | "qr";
}
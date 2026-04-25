import SignClient from "@walletconnect/sign-client";
import type { WalletConnectConfig, WalletConnectSession, SignXdrParams, SignAndSubmitXdrParams } from "./types";

const STELLAR_METHODS = [
  "stellar_signXDR",
  "stellar_signAndSubmitXDR",
];

const STELLAR_EVENTS = [
  "accountsChanged",
];

export async function initWalletConnect(config: WalletConnectConfig): Promise<{
  client: SignClient;
  session: WalletConnectSession;
  pairingUri: string;
}> {
  const client = await SignClient.init({
    logger: config.logger,
    relayUrl: config.relayUrl,
    metadata: config.metadata,
  });

  const requiredNamespaces = {
    stellar: {
      methods: STELLAR_METHODS,
      chains: [config.network === "pubnet" ? "stellar:pubnet" : "stellar:testnet"],
      events: STELLAR_EVENTS,
    },
  };

  const { uri, approval } = await client.connect({
    requiredNamespaces,
  });

  if (!uri) {
    throw new Error("Failed to generate pairing URI");
  }

  const session = await approval();

  if (!session) {
    throw new Error("Session approval was rejected");
  }

  const pairingUri = uri;

  return {
    client,
    session: {
      topic: session.topic,
      pairingUri,
      metadata: config.metadata,
    },
    pairingUri,
  };
}

export async function requestSignXDR(
  client: SignClient,
  topic: string,
  params: SignXdrParams
): Promise<string> {
  const result = await client.request({
    topic,
    chainId: params.networkPassphrase === "Public Stellar Network" ? "stellar:pubnet" : "stellar:testnet",
    request: {
      method: "stellar_signXDR",
      params: {
        xdr: params.xdr,
        networkPassphrase: params.networkPassphrase,
      },
    },
  });

  return result as string;
}

export async function requestSignAndSubmitXDR(
  client: SignClient,
  topic: string,
  params: SignAndSubmitXdrParams
): Promise<{ xdr: string; hash: string }> {
  const result = await client.request({
    topic,
    chainId: params.networkPassphrase === "Public Stellar Network" ? "stellar:pubnet" : "stellar:testnet",
    request: {
      method: "stellar_signAndSubmitXDR",
      params: {
        xdr: params.xdr,
        networkPassphrase: params.networkPassphrase,
      },
    },
  });

  return result as { xdr: string; hash: string };
}

export async function disconnectWalletConnect(client: SignClient, topic: string): Promise<void> {
  try {
    await client.disconnect({
      topic,
      reason: { code: 6000, message: "User disconnected" },
    });
  } catch {
    // Already disconnected or doesn't exist
  }
}
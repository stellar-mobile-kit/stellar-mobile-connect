import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { ReactNode } from "react";
import type { ConnectionStatus, WalletSession } from "./types";
import { initWalletConnect, requestSignXDR, requestSignAndSubmitXDR, disconnectWalletConnect } from "@smk/walletconnect";
import { buildDeepLink, getWallet as getWalletHelper } from "@smk/wallets";
import { StellarNetwork } from "./constants";

export interface StellarKitProviderConfig {
  network: "pubnet" | "testnet";
  walletConnectProjectId: string;
  appMeta: {
    name: string;
    url: string;
    icon?: string;
  };
}

export interface StellarKitState {
  config: StellarKitProviderConfig;
  status: ConnectionStatus;
  address: string | null;
  publicKey: string | null;
  sessions: WalletSession[];
  pairingUri: string | null;
  walletId: string | null;
  error: Error | null;
  client: unknown;
  connect: (walletId: string) => Promise<void>;
  signTransaction: (xdr: string) => Promise<string>;
  signAndSubmit: (xdr: string) => Promise<{ xdr: string; hash: string }>;
  disconnect: () => Promise<void>;
}

const StellarKitContext = createContext<StellarKitState | null>(null);

export function StellarMobileKitProvider({
  children,
  config,
}: {
  children: ReactNode;
  config: StellarKitProviderConfig;
}) {
  const [status, setStatus] = useState<ConnectionStatus>("idle");
  const [address, setAddress] = useState<string | null>(null);
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [sessions, setSessions] = useState<WalletSession[]>([]);
  const [pairingUri, setPairingUri] = useState<string | null>(null);
  const [walletId, setWalletId] = useState<string | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [client, setClient] = useState<unknown>(null);

  const connect = useCallback(
    async (walletIdToConnect: string) => {
      try {
        setStatus("connecting");
        setError(null);
        setWalletId(walletIdToConnect);

        const wallet = getWalletHelper(walletIdToConnect);
        if (!wallet) {
          throw new Error(`Wallet not found: ${walletIdToConnect}`);
        }

        const wcProjectId = config.walletConnectProjectId;

        const result = await initWalletConnect({
          projectId: wcProjectId,
          metadata: {
            name: config.appMeta.name,
            description: config.appMeta.name,
            url: config.appMeta.url,
            icons: config.appMeta.icon ? [config.appMeta.icon] : [],
          },
          network: config.network,
        });

        setClient(result.client);

        const deepLink = buildDeepLink(walletIdToConnect, result.pairingUri);

        if (deepLink) {
          try {
            const { Linking } = require("react-native");
            await Linking.openURL(deepLink);
          } catch {
            setPairingUri(result.pairingUri);
          }
        }

        setStatus("connected");
        setPairingUri(result.pairingUri);
      } catch (e) {
        setError(e instanceof Error ? e : new Error("Connection failed"));
        setStatus("error");
      }
    },
    [config]
  );

  const signTransaction = useCallback(
    async (xdr: string): Promise<string> => {
      if (!client || !address) {
        throw new Error("Not connected");
      }

      return requestSignXDR(client as never, "", {
        xdr,
        networkPassphrase: config.network === "pubnet" ? "Public Stellar Network" : "Test SDF Network ; September 2015",
      });
    },
    [client, address, config.network]
  );

  const signAndSubmit = useCallback(
    async (xdr: string): Promise<{ xdr: string; hash: string }> => {
      if (!client || !address) {
        throw new Error("Not connected");
      }

      return requestSignAndSubmitXDR(client as never, "", {
        xdr,
        networkPassphrase: config.network === "pubnet" ? "Public Stellar Network" : "Test SDF Network ; September 2015",
      });
    },
    [client, address, config.network]
  );

  const disconnect = useCallback(async () => {
    if (client && walletId) {
      await disconnectWalletConnect(client as never, "");
    }
    setStatus("disconnected");
    setAddress(null);
    setPublicKey(null);
    setWalletId(null);
    setPairingUri(null);
  }, [client, walletId]);

  const value: StellarKitState = {
    config,
    status,
    address,
    publicKey,
    sessions,
    pairingUri,
    walletId,
    error,
    client,
    connect,
    signTransaction,
    signAndSubmit,
    disconnect,
  };

  return <StellarKitContext.Provider value={value}>{children}</StellarKitContext.Provider>;
}

export function useStellarKit(): StellarKitState {
  const context = useContext(StellarKitContext);
  if (!context) {
    throw new Error("StellarMobileKitProvider must be used within a StellarMobileKitProvider");
  }
  return context;
}
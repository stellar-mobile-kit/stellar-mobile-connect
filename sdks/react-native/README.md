# @stellar-mobile-kit/react-native

React Native SDK for Stellar wallet connections — iOS & Android

## Install

```bash
npm install @stellar-mobile-kit/react-native
```

**Peer Dependencies:**
- React 18+
- React Native 0.73+

## Setup

Wrap your app with `StellarMobileKitProvider`:

```tsx
import { StellarMobileKitProvider, StellarNetwork } from "@stellar-mobile-kit/react-native";

export default function App() {
  return (
    <StellarMobileKitProvider config={{
      network: StellarNetwork.PUBLIC,
      walletConnectProjectId: "YOUR_WC_PROJECT_ID",
      appMeta: {
        name: "My Stellar App",
        url: "https://myapp.com",
      },
    }}>
      <YourApp />
    </StellarMobileKitProvider>
  );
}
```

## Hooks

### useStellarWallet()

Primary hook for wallet connections:

```tsx
import { useStellarWallet } from "@stellar-mobile-kit/react-native";

function ConnectButton() {
  const { connect, address, status, signTransaction, disconnect, error, pairingUri } = useStellarWallet();

  return (
    <Button
      onPress={() => connect("lobstr")}
      title={address ? `Connected: ${address.slice(0, 8)}...` : "Connect LOBSTR"}
      disabled={status === "connecting"}
    />
  );
}
```

**Returns:**

| Property | Type | Description |
|----------|------|-------------|
| `status` | `"idle" \| "connecting" \| "connected" \| "disconnected" \| "error"` | Connection status |
| `address` | `string \| null` | Connected wallet address |
| `publicKey` | `string \| null` | Wallet public key |
| `sessions` | `WalletSession[]` | Active sessions |
| `pairingUri` | `string \| null` | WalletConnect pairing URI (for QR) |
| `connect` | `(walletId: string) => Promise<void>` | Connect to wallet |
| `signTransaction` | `(xdr: string) => Promise<string>` | Sign transaction |
| `signAndSubmit` | `(xdr: string) => Promise<{xdr, hash}>` | Sign and submit |
| `disconnect` | `() => Promise<void>` | Disconnect wallet |
| `error` | `Error \| null` | Last error |

### useStellarWalletConnect()

Lower-level hook for WalletConnect sessions:

```tsx
import { useStellarWalletConnect } from "@stellar-mobile-kit/react-native";

function WalletConnectButton() {
  const { connect, disconnect, sessions } = useStellarWalletConnect();
  
  // ... same API as useStellarWallet
}
```

## Deep Link + QR Fallback

When `connect("lobstr")` is called:

1. SDK tries to open LOBSTR via deep link (`lobstr://wc?uri=...`)
2. If LOBSTR is not installed, `pairingUri` becomes available
3. Render `pairingUri` as a QR code for the user to scan

```tsx
import { encodeToDataUrl } from "@smk/qr";

function QRScreen() {
  const { pairingUri } = useStellarWallet();
  const [qrDataUrl, setQrDataUrl] = useState("");

  useEffect(() => {
    if (pairingUri) {
      encodeToDataUrl(pairingUri).then(setQrDataUrl);
    }
  }, [pairingUri]);

  return <Image source={{ uri: qrDataUrl }} />;
}
```

## Re-exported Packages

This SDK re-exports all core packages for convenience:

```tsx
import { Sep7Tx, Sep7Pay } from "@stellar-mobile-kit/react-native";
import { encodeToDataUrl } from "@stellar-mobile-kit/react-native";
import { StellarNetwork } from "@stellar-mobile-kit/react-native";
import { buildDeepLink, getWallet } from "@stellar-mobile-kit/react-native";
```

## License

MIT — see [LICENSE](../../LICENSE)
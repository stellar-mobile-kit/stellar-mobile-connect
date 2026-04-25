# @smk/qr

QR code encoder for SEP-0007 URIs — cross-device Stellar wallet connections

## Install

```bash
npm install @smk/qr
```

## When to Use QR vs Deep Link

| Scenario | Recommendation |
|----------|--------------|
| Same device, wallet app installed | Deep link (`buildDeepLink`) |
| Same device, wallet NOT installed | QR code |
| Different device (desktop ↔ mobile) | QR code |

## Usage

### Encode to Data URL

```ts
import { encodeToDataUrl } from "@smk/qr";

const dataUrl = await encodeToDataUrl("web+stellar:tx?xdr=AAAA...");
// → "data:image/png;base64,iVBORw0KGgo..."
```

### Encode to SVG

```ts
import { encodeToSvg } from "@smk/qr";

const svg = encodeToSvg("web+stellar:tx?xdr=AAAA...");
// → "<svg xmlns=\"http://www.w3.org/2000/svg..."
```

### Encode to Terminal

```ts
import { encodeToTerminal } from "@smk/qr";

const ascii = await encodeToTerminal("web+stellar:tx?xdr=AAAA...");
// → "██▀▀██▀▀██▀▀██..."
```

## React Native Usage

```tsx
import { encodeToDataUrl } from "@smk/qr";
import { Image } from "react-native";

function QRScreen({ uri }: { uri: string }) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  useEffect(() => {
    encodeToDataUrl(uri).then(setQrDataUrl);
  }, [uri]);

  return <Image source={{ uri: qrDataUrl }} style={{ width: 200, height: 200 }} />;
}
```

## Flutter Usage

This package outputs SVG, which can be rendered in Flutter using packages like `flutter_svg`.

## License

MIT — see [LICENSE](../../LICENSE)
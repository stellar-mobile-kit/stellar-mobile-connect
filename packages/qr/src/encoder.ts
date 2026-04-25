import QRCode from "qrcode";
import type { QREncoderOptions } from "./types";

export async function encodeToDataUrl(data: string, options?: QREncoderOptions): Promise<string> {
  return QRCode.toDataURL(data, {
    width: options?.width ?? 256,
    margin: options?.margin ?? 2,
    color: {
      dark: options?.color ?? "#000000",
      light: options?.background ?? "#FFFFFF",
    },
    errorCorrectionLevel: options?.errorCorrectionLevel ?? "M",
  });
}

export async function encodeToSvg(data: string, options?: QREncoderOptions): Promise<string> {
  return QRCode.toString(data, {
    type: "svg",
    width: options?.width ?? 256,
    margin: options?.margin ?? 2,
    color: {
      dark: options?.color ?? "#000000",
      light: options?.background ?? "#FFFFFF",
    },
    errorCorrectionLevel: options?.errorCorrectionLevel ?? "M",
  });
}

export async function encodeToTerminal(data: string, options?: QREncoderOptions): Promise<string> {
  return QRCode.toString(data, {
    type: "terminal",
    width: options?.width ?? 40,
    margin: options?.margin ?? 1,
    color: {
      dark: options?.color ?? "black",
      light: options?.background ?? "white",
    },
    errorCorrectionLevel: options?.errorCorrectionLevel ?? "M",
  });
}
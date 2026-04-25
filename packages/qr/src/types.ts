export interface QREncoderOptions {
  width?: number;
  margin?: number;
  color?: string;
  background?: string;
  errorCorrectionLevel?: "L" | "M" | "Q" | "H";
}
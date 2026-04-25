import { Sep7Pay } from "./sep7-tx";

export { Sep7Pay };

export default class Sep7PayBuilder {
  static toAddress(destination: string, options?: {
    amount?: string;
    assetCode?: string;
    assetIssuer?: string;
    memo?: string;
    memoType?: "text" | "id" | "hash" | "return";
    networkPassphrase?: string;
    callback?: string;
    originDomain?: string;
  }): string {
    return Sep7Pay.toAddress(destination, options).toString();
  }
}
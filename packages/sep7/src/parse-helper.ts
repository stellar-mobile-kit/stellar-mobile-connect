import { decodeUriParams } from "./validate";

export function parseSep7Uri(uri: string): {
  operation: "tx" | "pay";
  params: Record<string, string>;
} {
  const urlMatch = uri.match(/^web\+stellar:(\w+)\?(.*)$/);
  if (!urlMatch) {
    throw new Error("Invalid SEP-0007 URI format");
  }

  const operation = urlMatch[1] as "tx" | "pay";
  if (operation !== "tx" && operation !== "pay") {
    throw new Error(`Unknown operation: ${operation}`);
  }

  const params = decodeUriParams(urlMatch[2]);

  return { operation, params };
}
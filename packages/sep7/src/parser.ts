import { parseSep7Uri } from "./sep7-tx";
import type { Sep7Operation } from "./types";

export { parseSep7Uri };

export function getOperationFromUri(uri: string): Sep7Operation {
  return parseSep7Uri(uri).operation;
}

export function getDestinationFromUri(uri: string): string | undefined {
  return parseSep7Uri(uri).params.destination;
}

export function getXdrFromUri(uri: string): string | undefined {
  return parseSep7Uri(uri).params.xdr;
}

export function getAmountFromUri(uri: string): string | undefined {
  return parseSep7Uri(uri).params.amount;
}
import type { SanwoProviderDefinition } from "@sanwohq/types";
import { template } from "./template.js";

export const squadProvider: SanwoProviderDefinition = {
  id: "squad",
  name: "squad",
  displayName: "Squad by GTCO",
  template,
  website: "https://squadco.com",
  documentation: "https://docs.squadco.com",
  amountInMinorUnit: true,
  supportedCurrencies: ["NGN", "USD"],
  supportedCountries: ["NG"],
  paymentMethods: ["card", "transfer", "ussd"],
};

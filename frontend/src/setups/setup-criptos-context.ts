import { StatesContextCriptos } from "@/interfaces/context-criptos";
import { setupFiatCurrency } from "./setup-fiat-currency";

export const setupStatesContext: StatesContextCriptos = {
    criptos: [],
    filteredCryptos: [],
    load: false,
    filter: "maxPrice",
    fiatCurrency: setupFiatCurrency,
    currency: "USD"
}
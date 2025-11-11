import { CryptoAsset } from "./criptos-assets";
import { FiatCurrency } from "./fiat-currency";

export interface StatesContextCriptos {
    criptos: CryptoAsset[],
    filteredCryptos: CryptoAsset[],
    load: boolean,
    filter: string,
    fiatCurrency: FiatCurrency
    currency: "R$" | "USD"
}

export interface LibsCryptosContext {
    updateState: <K extends keyof StatesContextCriptos>(key: K, value: StatesContextCriptos[K]) => void
    updateStates: (values: Partial<StatesContextCriptos>) => void
    loadCryptos: () => Promise<void>
    filterCryptos: (data?: CryptoAsset[], filtered?: string) => void
    updateFilter: (value: string) => void
    convertToFiatCurrency: (value: number, fiatCurrency: "R$" | "USD") => string
}

export interface PropsCryptosContext {
    states: StatesContextCriptos,
    libs: LibsCryptosContext
}
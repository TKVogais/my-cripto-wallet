import { CryptoAsset } from "./criptos-assets";
import { FiatCurrency } from "./fiat-currency";

export interface ResponseApi{
    criptos: CryptoAsset[],
    fiatCurrency: FiatCurrency
}
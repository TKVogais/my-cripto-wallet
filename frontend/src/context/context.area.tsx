'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { delay } from '@/lib/delay'
import { LibsCryptosContext, PropsCryptosContext, StatesContextCriptos } from '@/interfaces/context-criptos'
import { setupStatesContext } from '@/setups/setup-criptos-context'
import api from '@/lib/api'
import { CryptoAsset } from '@/interfaces/criptos-assets'
import { FiatCurrency } from '@/interfaces/fiat-currency'

// criação do context
const Context = createContext<PropsCryptosContext | undefined>(undefined)

export const CryptosProvider = ({ children }: { children: ReactNode }) => {
   const [states, setStates] = useState<StatesContextCriptos>(setupStatesContext)

   const libs: LibsCryptosContext = {
      updateState: <K extends keyof StatesContextCriptos>(key: K, value: StatesContextCriptos[K]) => {
         setStates(prev => ({ ...prev, [key]: value }))
      },
      updateFilter: (value: string) => {
         libs.filterCryptos(states.criptos, value)
         libs.updateState("filter", value)
      },
      updateStates: (values: Partial<StatesContextCriptos>) => {
         setStates(prev => ({ ...prev, ...values }))
      },
      async loadCryptos() {
         libs.updateState("load", true)
         await delay(1200)
         try {
            const response = await api.get("/cryptos/list")
            const data = response.data
            const fiatCurrency = (data.fiatCurrency.USDBRL) as FiatCurrency
            libs.filterCryptos(data.criptos)
            libs.updateStates({ fiatCurrency })
         } catch (error) {
            console.log(error)
            libs.updateStates({
               criptos: [],
               filteredCryptos: []
            })
         } finally {
            libs.updateState("load", false)
         }
      },
      filterCryptos(data?: CryptoAsset[], filtered?: string) {
         const filter = filtered ? filtered : states.filter
         const cryptos = data ?? states.criptos
         let sorted: CryptoAsset[]

         switch (filter) {
            case "minPrice":
               sorted = [...cryptos].sort((a, b) => (a.current_price ?? 0) - (b.current_price ?? 0))
               break
            case "maxVariation":
               sorted = [...cryptos].sort((a, b) => (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0))
               break
            case "minVariation":
               sorted = [...cryptos].sort((a, b) => (a.price_change_percentage_24h ?? 0) - (b.price_change_percentage_24h ?? 0))
               break
            default:
               sorted = [...cryptos].sort((a, b) => (b.current_price ?? 0) - (a.current_price ?? 0))
         }

         libs.updateStates({
            ...(data ? { criptos: data } : {}),
            filteredCryptos: sorted,
         })
      },
      convertToFiatCurrency: function (value: number, fiatCurrency: "R$" | "USD"): string {
         let convertedValue = value;
         let symbol = "USD";

         switch (fiatCurrency) {
            case "R$":
               convertedValue = value * (states?.fiatCurrency?.high);
               symbol = "R$";
               break;
            default:
               symbol = "USD";
               break;
         }

         return `${symbol} ${convertedValue.toLocaleString("pt-BR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
         })}`;
      }

   }

   return (
      <Context.Provider value={{ states, libs }}>
         {children}
      </Context.Provider>
   )
}

export const useCryptos = () => {
   const context = useContext(Context)
   if (!context) {
      throw new Error('useCryptos deve ser usado dentro de CryptosProvider')
   }
   return context
}

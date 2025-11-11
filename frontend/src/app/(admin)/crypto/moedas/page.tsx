import { Metadata } from "next";
import { CryptosProvider } from "@/context/context.area";
import GerenciamentoCryptos from "./_gerenciamento.cryptos";

export const metadata: Metadata = {
  title: "My Cripto Wallet | Critps",
  description: "Visualização das Moedas em tempo real",
};

const providers = [CryptosProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
      <GerenciamentoCryptos />
    </AppProviders>
  )
}


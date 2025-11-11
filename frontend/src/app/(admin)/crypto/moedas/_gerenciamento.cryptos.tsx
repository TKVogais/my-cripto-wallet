'use client'
import { HeaderGerenciamento } from "@/components/header-gerenciamento";
import { useCryptos } from "@/context/context.area";
import TabelaCryptos from "./_tabela.criptos";
import FiltroDropdown from "@/components/ButtonDropdown";

export default function GerenciamentoCryptos() {

   const { states, libs } = useCryptos()

   return (
      <div className="min-h-[565px] rounded-xl border border-gray-200 bg-white p-2 dark:border-gray-800 dark:bg-white/[0.03]">
         {/* Container interno com flex vertical */}
         <div className="flex flex-col h-full">
            {/* Linha superior: Cabeçalho + Bottom Bar - 50% da altura */}
            <div className="flex h-1/2 border-b border-gray-200 dark:border-gray-800">
               {/* Cabeçalho - 50% da largura */}
               <HeaderGerenciamento
                  title="Criptomoedas"
                  load={states.load}
                  loadData={libs.loadCryptos}
               />
               <div className="flex items-center gap-2">
                  <div className={`w-[38px] h-[38px] flex items-center justify-center`}>

                  </div>
                  <div className={`w-[38px] h-[38px] flex items-center justify-center`}>
                     <FiltroDropdown
                        handleSelect={libs.updateFilter}
                        selectedValue={states.filter}
                     />
                  </div>
               </div>
            </div>

            {/* Área da tabela - 50% da altura */}
            <div className="flex-1 p-4 overflow-auto h-full">
               <TabelaCryptos />
            </div>
         </div>
      </div>
   );
}

'use client'

import React, { useEffect } from "react"
import {
   Table,
   TableBody,
   TableCell,
   TableHeader,
   TableRow,
} from "../../../../components/ui/table"

import { useCryptos } from "@/context/context.area"
import { CryptoAsset } from "@/interfaces/criptos-assets"
import { PreviewCryptoAsset } from "@/components/PreviewCrypto"

export default function TabelaCryptos() {
   const { libs, states } = useCryptos()

   useEffect(() => {
      const loadCryptos = async () => {
         await libs.loadCryptos()
      }
      loadCryptos()
      const intervalo = setInterval(loadCryptos, 60000);
      return () => clearInterval(intervalo);
   }, [])


   // useEffect(() => {

   // }, [states.filteredCryptos])

   return (
      <div className="w-full h-full overflow-auto">
         <div className="w-full h-auto min-w-full max-h-[520px] overflow-auto">

            <Table className="w-full table-auto border-collapse">
               {/* Table Header fixo */}
               <TableHeader className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-white/[0.05] z-10">
                  <TableRow>
                     <TableCell
                        isHeader
                        className="w-[5%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        ID
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Moeda
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Preço (USD)
                     </TableCell>

                     <TableCell
                        isHeader
                        className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Preço (R$)
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Variação em 24h
                     </TableCell>

                  </TableRow>
               </TableHeader>

               {/* Table Body */}
               <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                  {states.load ? (
                     // 🔄 Exibe um loading enquanto busca os dados
                     <TableRow>
                        <td
                           colSpan={7}
                           className="px-4 py-6 text-center text-gray-500 text-xl dark:text-gray-400"
                        >
                           Carregando as criptomoedas...
                        </td>
                     </TableRow>
                  ) : states.filteredCryptos.length === 0 ? (
                     // ⚠️ Exibe mensagem quando não há dados
                     <TableRow>
                        <td
                           colSpan={7}
                           className="px-4 py-6 text-xl text-center text-gray-500 dark:text-gray-400"
                        >
                           Nenhuma criptomoeda foi encontrada.
                        </td>
                     </TableRow>
                  ) : (
                     states.filteredCryptos.map((cripto: CryptoAsset, index) => (
                        <TableRow key={`${cripto.id}`}>
                           <TableCell className="w-[5%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {index + 1}
                           </TableCell>
                           <TableCell className="px-4 py-3 text-center">
                              <PreviewCryptoAsset
                                 src={cripto.image}
                                 alt={cripto.id}
                                 widthImage={50}
                                 heigthImage={50}
                                 label={cripto.name}
                              />
                           </TableCell>
                           <TableCell className="w-[15%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {libs.convertToFiatCurrency(cripto.current_price ?? 0, "USD")}
                           </TableCell>
                           <TableCell className="w-[15%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {libs.convertToFiatCurrency(cripto.current_price ?? 0, "R$")}
                           </TableCell>
                           <TableCell className="w-[15%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {`${(cripto.price_change_percentage_24h)?.toFixed(2)} %`}
                           </TableCell>
                        </TableRow>
                     ))
                  )}
               </TableBody>
            </Table>
         </div>
      </div>
   )
}

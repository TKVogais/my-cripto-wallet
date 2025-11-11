Types 

import { Lote } from "./types.lotes";

export interface Area {
   idarea: number,
   area: string,
   lote: Lote
   hect: number
   hectplant: number
   plantas: number
}

export interface StatesAreasContext {
   mode: string,
   load: boolean,
   message: string,
   area: Area,
   areaSelecionada: Area,
   areas: Area[],
   status: number,
   adicionarLote: boolean
   isOpen: boolean
}

export interface LibsAreasContext {
   updateState: <K extends keyof StatesAreasContext>(key: K, value: StatesAreasContext[K]) => void
   updateStates: (values: Partial<StatesAreasContext>) => void
   updateArea: <K extends keyof Area>(key: K, value: Area[K]) => void;
   createUpdateArea: (mode: "create" | "update", lote: Lote) => void;
   statusForVariant: (status: number) => "success" | "warning" | "error" | "info"
   validarArea: () => boolean
   compararArea: () => boolean
   openModal: () => void
   closeModal: () => void
   loadAreas: (force: boolean)=> Promise<void>
}

export interface PropsAreasContext {
   states: StatesAreasContext
   libs: LibsAreasContext
}

Setup

import { Area, StatesAreasContext } from "@/types/types.areas";
import { setupLote } from "./setup.states.lotes";

export const setupArea: Area = {
   idarea: 0,
   area: "",
   lote: setupLote,
   hect: 0,
   hectplant: 0,
   plantas: 0
}


   
export const setupStatesAreas: StatesAreasContext = {
   mode: "",
   load: false,
   message: "",
   area: setupArea,
   areaSelecionada: setupArea,
   areas: [],
   status: 0,
   adicionarLote: false,
   isOpen: false
}

Service

import api from "@/lib/api"
import { Area } from "@/types/types.areas"

export const createUpdateAreas = async (mode: "create" | "update", area: Area) => {
    const verb: "post" | "put" = mode === "create" ? "post" : "put"
    const url = `/areas/${mode}`
    const { lote, ...withArea } = area
    const dados = {...withArea, idlote: lote.idlote}
    try {
        const { data } = await api[verb](url, dados)
        console.log(data)
        return data
    } catch (error) {
        return {
            status: 500,
            message: `Falha ao ${mode == "create" ? "criar" : "atualizar"} a área!`
        }
    }
}

export const findAllAreas = async () => {
    try {
        const { data } = await api.get("/areas/list")
        console.log(data)
        return data
    } catch (error) {
        return []
    }
}

Context

'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { delay } from '@/lib/delay'
import { setupStatesAreas } from '@/setups/setup.states.areas'
import { Area, LibsAreasContext, PropsAreasContext, StatesAreasContext } from '@/types/types.areas'
import { createUpdateAreas, findAllAreas } from '@/service/areas.service'

// criação do context
const Context = createContext<PropsAreasContext | undefined>(undefined)

export const AreasProvider = ({ children }: { children: ReactNode }) => {
   const [states, setStates] = useState<StatesAreasContext>(setupStatesAreas)

   const libs: LibsAreasContext = {
      openModal: function (): void {
         libs.updateState("isOpen", true)
      },
      closeModal: function (): void {
         libs.updateState("isOpen", false)
      },
      updateState: <K extends keyof StatesAreasContext>(key: K, value: StatesAreasContext[K]) => {
         setStates(prev => ({ ...prev, [key]: value }))
      },

      updateStates: (values: Partial<StatesAreasContext>) => {
         setStates(prev => ({ ...prev, ...values }))
      },

      statusForVariant: (status: number): "success" | "warning" | "error" | "info" => {
         switch (status) {
            case 200:
               return "success"
            case 400:
               return "warning"
            case 500:
               return "error"
            default:
               return "info"
         }
      },

      updateArea: function <K extends keyof Area>(key: K, value: Area[K]): void {
         setStates(prev => ({
            ...prev,
            area: {
               ...prev.area,
               [key]: value
            }
         }))
      },

      createUpdateArea: async (mode: "create" | "update", lote: any) => {
         libs.updateState("load", true)
         try {
            await delay()
            const response = await createUpdateAreas(mode, states.area)
            libs.updateStates({
               ...response,
               load: false
            })
            await delay(1500)
            if (response.status === 200 && response.area) {
               const cached = localStorage.getItem("areas")
               const areas: Area[] = cached ? JSON.parse(cached) : []

               if (mode === "create") {
                  areas.push({ ...response.area, lote: states.area.lote })
               } else if (mode === "update") {
                  const idx = areas.findIndex(b => b.idarea === response.area.idarea)
                  if (idx !== -1) {
                     areas[idx] = { ...response.area, lote: states.area.lote }
                  } else {
                     // caso não encontre, opcionalmente adiciona
                     areas.push({ ...response.area, lote: states.area.lote })
                  }
               }

               // Salva e atualiza estado
               localStorage.setItem("areas", JSON.stringify(areas))

               libs.updateStates({
                  areas: areas,
                  isOpen: false
               })
            }

            libs.updateState("message", "")
         } catch {
            libs.updateStates({
               status: 500,
               message: "Falha ao cadastrar a área!"
            })
            await delay(2000)
            libs.updateState("message", "")
         } finally {
         }
      },

      validarArea: function (): boolean {
         const { area } = states
         if (area.area?.trim() === "" ||
            area.hect <= 0 ||
            area.hectplant <= 0 ||
            area.plantas <= 0 ||
            area.lote?.lote?.trim() === "") return false
         return true
      },

      compararArea: function (): boolean {
         const { area, areaSelecionada } = states
         return (
            area.area === areaSelecionada.area &&
            area.hect === areaSelecionada.hect &&
            area.hectplant === areaSelecionada.hectplant &&
            area.plantas === areaSelecionada.plantas &&
            area.lote.idlote === areaSelecionada.lote.idlote
         )
      },
      async loadAreas(force = false) {
         try {
            libs.updateState("load", true)
            const cached = localStorage.getItem("areas")
            console.log(cached)
            if (cached && cached.length > 0 && !force) {
               console.log("Usando dados da cache")
               const areasLocal = JSON.parse(cached)
               libs.updateState("areas", areasLocal)
               return
            }
            await delay(1000)
            console.log("Usando dados da API")
            const areasApi = await findAllAreas()
            console.log(areasApi)
            libs.updateState("areas", areasApi)
            // 3️⃣ Salva no localStorage
            localStorage.setItem("areas", JSON.stringify(areasApi))

         } catch (error) {
            console.log(error)
            console.error("Erro ao carregar as areas:", error)
            libs.updateStates({
               message: "Erro ao carregar as areas",
               status: 500
            })
         } finally {
            libs.updateState("load", false)
         }
      }
   }

   return (
      <Context.Provider value={{ states, libs }}>
         {children}
      </Context.Provider>
   )
}

export const useAreas = () => {
   const context = useContext(Context)
   if (!context) {
      throw new Error('useAreas deve ser usado dentro de AreasProvider')
   }
   return context
}

Page

import { Metadata } from "next";
import { LotesProvider } from "@/context/context.lotes";
import { AreasProvider } from "@/context/context.area";
import GerenciamentoAreas from "./_gerenciamento.areas";

export const metadata: Metadata = {
  title: "Encanto SO+ | Áreas",
  description: "Página de gerenciamento das Áreas",
};

const providers = [AreasProvider, LotesProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
     <GerenciamentoAreas/>
    </AppProviders>
  )
}

Tabela

'use client'

import React, { useEffect } from "react"
import {
   Table,
   TableBody,
   TableCell,
   TableHeader,
   TableRow,
} from "../../../../components/ui/table"

import Button from "@/components/ui/button/Button"
import { FaPen } from "react-icons/fa"
import { delay } from "@/lib/delay"
import { useAreas } from "@/context/context.area"
import { Area } from "@/types/types.areas"

interface PropsTabelaAreas {
   openModal: () => void
}

export default function TabelaAreas({ openModal }: PropsTabelaAreas) {
   const { libs, states } = useAreas()

   const loadAreas = async () => {
      await libs.loadAreas(false)
   }

   useEffect(() => {
      loadAreas()
   }, [])

   const editarArea = async (idarea: number) => {
      libs.updateState("mode", "update")
      const areaSelecionada = states.areas.find((area: Area) => area.idarea === idarea)
      if (areaSelecionada) {
         libs.updateStates({
            area: areaSelecionada,
            areaSelecionada
         })
      }
      await delay(10)
      libs.openModal()
   }

   return (
      <div className="w-full h-full overflow-auto">
         <div className="w-full h-auto min-w-full max-h-[550px] overflow-auto">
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
                        Área
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Lote
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Hectares
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Hect. Plantado
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Plantas
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[20%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Ações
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
                           Carregando áreas...
                        </td>
                     </TableRow>
                  ) : states.areas.length === 0 ? (
                     // ⚠️ Exibe mensagem quando não há dados
                     <TableRow>
                        <td
                           colSpan={7}
                           className="px-4 py-6 text-xl text-center text-gray-500 dark:text-gray-400"
                        >
                           Nenhuma área foi encontrada.
                        </td>
                     </TableRow>
                  ) : (
                     states.areas.map((area: Area) => (
                        <TableRow key={area.idarea}>
                           <TableCell className="w-[5%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {area.idarea}
                           </TableCell>
                           <TableCell className="w-[15%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {area.area}
                           </TableCell>
                           <TableCell className="w-[15%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {area.lote?.lote}
                           </TableCell>
                           <TableCell className="w-[10%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {area.hect}
                           </TableCell>
                           <TableCell className="w-[10%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {area.hectplant}
                           </TableCell>
                           <TableCell className="w-[10%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {area.plantas}
                           </TableCell>
                           <TableCell className="w-[20%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              <div className="flex items-center justify-center gap-3">
                                 <Button
                                    startIcon={<FaPen />}
                                    onClick={() => editarArea(area.idarea)}
                                 >
                                    Editar
                                 </Button>
                              </div>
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

Gerenciamento

'use client'
import Button from "@/components/ui/button/Button";
import { FaPlus } from "react-icons/fa";
import { useModal } from "@/hooks/useModal";
import TabelaLotes from "./_tabela.area";
import { useAreas } from "@/context/context.area";
import { ModalCriarEditarAreas } from "./_criar.editar.areas";
import { Tooltip } from "@/components/ui/tooltip";
import { Loader } from "@/components/ui/loader";
import { HiArrowPath } from "react-icons/hi2";
import { HeaderGerenciamento } from "@/components/ui/header-gerenciamento";

export default function GerenciamentoAreas() {

   const { states: statesAreas, libs: libsAreas } = useAreas()
   const { isOpen, openModal, closeModal } = useModal()

   const cadastrarArea = () => {
      libsAreas.updateState("mode", "create")
      libsAreas.openModal()
   }
 
   return (
      <div className="min-h-[565px] rounded-xl border border-gray-200 bg-white p-2 dark:border-gray-800 dark:bg-white/[0.03]">
         {/* Container interno com flex vertical */}
         <div className="flex flex-col h-full">
            {/* Linha superior: Cabeçalho + Bottom Bar - 50% da altura */}
            <div className="flex h-1/2 border-b border-gray-200 dark:border-gray-800">
               {/* Cabeçalho - 50% da largura */}
               <HeaderGerenciamento
                  title="Cadastro de Áreas"
                  load={statesAreas.load}
                  loadData={libsAreas.loadAreas}
               />

               {/* Botões alinhados à direita */}
               <div className="flex-1 flex items-center justify-end gap-2 pr-1 pb-2">
                  <Button startIcon={<FaPlus />} onClick={cadastrarArea}>
                     Nova Área
                  </Button>
               </div>
            </div>
            {/* Área da tabela - 50% da altura */}
            <div className="flex-1 p-4 overflow-auto h-full">
               <TabelaLotes openModal={openModal} />
               <ModalCriarEditarAreas isOpen={isOpen} closeModal={closeModal} />
            </div>
         </div>
      </div>
   );
}

Modal

'use client'

import { JSX, useEffect } from "react"
import { Modal } from "@/components/ui/modal"
import Label from "@/components/form/Label"
import Input from "@/components/form/input/InputField"
import Button from "@/components/ui/button/Button"
import Alert from "@/components/ui/alert/Alert"
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa"

import { useAreas } from "@/context/context.area"
import { setupArea } from "@/setups/setup.states.areas"
import InputDropdown from "@/components/ui/dropdown/InputDropdown"
import InputDropdownGeneric from "@/components/ui/dropdown/DropdownObj"
import { useLotes } from "@/context/context.lotes"
import Checkbox from "@/components/form/input/Checkbox"
import { setupLote } from "@/setups/setup.states.lotes"
import { ContentModalLotes } from "../lotes/_content.modal"

export interface ModalProps {
  isOpen: boolean
  closeModal: () => void
}

export function ModalCriarEditarAreas({ isOpen, closeModal }: ModalProps): JSX.Element {
  const { libs: libsAreas, states: statesAreas } = useAreas()
  const { libs: libsLotes, states: statesLotes } = useLotes()
  const { mode, load, message } = statesAreas

  const loadLotes = async () => {
    await libsLotes.loadLotes(false)
  }
  useEffect(() => {
    loadLotes()
  }, [])

  const fecharResetarModal = (): void => {
    libsAreas.updateStates({
      areaSelecionada: setupArea,
      area: setupArea,
      mode: "create"
    })
    libsAreas.closeModal()
  }

  const cadastrarLote = () => {
    libsAreas.updateState("adicionarLote", !statesAreas.adicionarLote)
    libsAreas.updateArea("lote", setupLote)
  }

  return (
    <Modal isOpen={statesAreas.isOpen} onClose={libsAreas.closeModal} showCloseButton={false}>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="relative flex h-[90vh] w-full max-w-[700px] flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900">

          {/* HEADER */}
          <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                {mode === "create"
                  ? load ? "Cadastrando a nova área..." : "Cadastrar Área"
                  : "Atualizar dados da área."}
              </h4>
              <div className="h-[40px] flex items-center mt-2">
                {load ? (
                  <div className="w-7 h-7 border-[3px] border-t-transparent border-gray-500 dark:border-white/30 rounded-full animate-spin" />
                ) : (
                  (message &&
                    <Alert
                      variant={libsAreas.statusForVariant(statesAreas.status)}
                      title={statesAreas.message}
                      message=""
                      showLink={false}
                      linkHref="/"
                      linkText="Learn more"
                    />)
                )}
              </div>
            </div>
            <p className="text-[16px] text-gray-500 dark:text-gray-400">
              {load
                ? "Aguarde alguns instantes..."
                : mode === "create"
                  ? "Preencha todos os campos abaixo."
                  : "Atualize os campos desejados"}
            </p>
          </div>

          {/* FORMULÁRIO */}
          <form className="flex-1 overflow-y-auto px-6 py-4">
            <div className="mb-4">
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">

                <div className="col-span-2">
                  <Label>Nome da Área</Label>
                  <Input
                    name="area"
                    type="text"
                    value={statesAreas?.area?.area || ""}
                    onChange={(e) => libsAreas.updateArea("area", e.target.value)}
                  />
                </div>

                <div>
                  <Label>Hectares</Label>
                  <Input
                    name="hect"
                    type="number"
                    value={statesAreas.area.hect || 0}
                    onChange={(e) => libsAreas.updateArea("hect", Number(e.target.value))}
                  />
                </div>

                <div>
                  <Label>Hectares Plantados</Label>
                  <Input
                    name="hectplant"
                    type="number"
                    value={statesAreas.area.hectplant || 0}
                    onChange={(e) => libsAreas.updateArea("hectplant", Number(e.target.value))}
                  />
                </div>

                <div>
                  <Label>Número de Plantas</Label>
                  <Input
                    name="plantas"
                    type="number"
                    value={statesAreas.area.plantas || 0}
                    onChange={(e) => libsAreas.updateArea("plantas", Number(e.target.value))}
                  />
                </div>

                {!statesAreas.adicionarLote &&
                  <div>
                    <Label>Lote</Label>
                    <InputDropdownGeneric
                      value={statesAreas?.area?.lote?.lote || ""}
                      labelKey={"lote"}
                      options={statesLotes.lotes}
                      onSelect={(val) => libsAreas.updateArea("lote", val)}
                    />
                  </div>
                }
                {/* <div className="col-span-2">
                  <label htmlFor="cadastrar-dados-bancarios" className="flex items-center gap-2">
                    <Checkbox checked={statesAreas.adicionarLote} onChange={cadastrarLote} />
                    <span className="text-sm">Cadastrar um novo lote?</span>
                  </label>
                </div> */}
                {statesAreas.adicionarLote && <ContentModalLotes />}
              </div>
            </div>
          </form>

          {/* FOOTER */}
          <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4 dark:border-white/10">
            <Button
              startIcon={<FaTimes size={14} />}
              size="sm"
              variant="outline"
              onClick={fecharResetarModal}
            >
              Fechar
            </Button>

            {mode === "create"
              ? libsAreas.validarArea() && (
                <Button
                  startIcon={<FaPlus size={14} className="text-white" />}
                  size="sm"
                  onClick={() => {
                    if (!load) libsAreas.createUpdateArea("create", statesLotes.lote)
                  }}
                >
                  Cadastrar
                </Button>
              )
              : !libsAreas.compararArea() && (
                <Button
                  startIcon={<FaCheck size={14} className="text-white" />}
                  variant="green"
                  size="sm"
                  onClick={() => {
                    if (!load) libsAreas.createUpdateArea("update", statesLotes.lote)
                  }}
                >
                  Salvar Alterações
                </Button>
              )}
          </div>
        </div>
      </div>
    </Modal>
  )
}

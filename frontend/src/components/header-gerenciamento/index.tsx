import { HiArrowPath } from "react-icons/hi2"
import Button from "../ui/button/Button"
import { Loader } from "../loader"
import { Tooltip } from "../ui/tooltip"

export interface PropsHeader {
    title: string
    load: boolean
    loadData: (force: boolean) => Promise<void>
    showButton?: boolean
}

export const HeaderGerenciamento = ({ title, load, loadData, showButton = true }: PropsHeader) => {
    const classNameLoaderButton = `w-10 h-10 rounded-full ${load ? "bg-transparent hover:bg-transparent" : "bg-brand-500 hover:bg-brand-600 "}border border-blue-300 flex items-center justify-center transition`
    return (
        <div className="flex flex-1 items-center justify-start gap-3 p-3 border-gray-200 dark:border-gray-800">
            <h1 className="text-xl font-semibold">{title}</h1>
            <div className={classNameLoaderButton}>
                <Tooltip
                    content={load ? "Carregando..." : "Atualizar"}
                    position="top"
                >
                    {load ?
                        <Loader sizeClassName={""} /> :
                        (showButton &&
                            <Button
                                startIcon={<HiArrowPath color="#fff" size={22} fontWeight={"bold"} />}
                                className="w-full h-full flex items-center justify-center bg-transparent hover:bg-transparent text-white"
                                onClick={async () => { await loadData(true) }}
                            >
                                {``}
                            </Button>
                        )
                    }
                </Tooltip>
            </div>
        </div>
    )
}
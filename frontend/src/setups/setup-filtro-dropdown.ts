import { FiltroDropdownValue } from "@/interfaces/filtro-dropdown-values";

export const setupFiltroDropDown: FiltroDropdownValue[] = [
    {
        label: "Maior Preço",
        value: "maxPrice"
    },
    {
        label: "Menor Preço",
        value: "minPrice"
    },
    {
        label: "Maior Variação 24h",
        value: "maxVariation"
    },
    {
        label: "Menor Variação 24h",
        value: "minVariation"
    }
]
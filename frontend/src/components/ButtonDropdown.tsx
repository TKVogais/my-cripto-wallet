'use client';

import React, { useState, useRef, useEffect } from "react";
import { Tooltip } from "@/components/ui/tooltip";
import { FaFilter } from "react-icons/fa";
import { PropsFilterDropdown } from "@/interfaces/props-filter-dropdow";
import Button from "./ui/button/Button";
import { setupFiltroDropDown } from "@/setups/setup-filtro-dropdown";
import { FiltroDropdownValue } from "@/interfaces/filtro-dropdown-values";

export default function FiltroDropdown({ handleSelect = () => { }, selectedValue = "" }: PropsFilterDropdown) {

    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (!containerRef.current?.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleDropSelected = (filtro: FiltroDropdownValue) => {
        setOpen(false)
        handleSelect(filtro.value)
    }

    return (
        <div ref={containerRef} className={`relative w-10 h-10 rounded-full bg-brand-500 hover:bg-brand-600 border border-blue-300 flex items-center justify-center transition`}>
            {/* Botão circular */}
            <Tooltip content="Filtros" position="top">
                <Button
                    startIcon={<FaFilter color="#fff" size={18} />}
                    className="w-full h-full flex items-center justify-center bg-transparent hover:bg-transparent text-white"
                    onClick={() => setOpen(prev => !prev)}
                >
                    {``}
                </Button>
            </Tooltip>

            {/* Dropdown suspenso com todas as opções */}
            {open && (
                <ul className="absolute left-0 translate-x-[-80%] translate-y-[60%] w-48 bg-white border border-gray-300 rounded shadow-lg z-50 max-h-64 overflow-y-auto">
                    {setupFiltroDropDown.map((filtro: FiltroDropdownValue) => (


                        <li
                            key={filtro.label}
                            className={`px-4 py-2 cursor-pointer hover:bg-blue-100 ${setupFiltroDropDown.find((st) => st.value === selectedValue)?.label === filtro.label ? "bg-blue-200 font-semibold" : ""
                                }`}
                            onClick={() => handleDropSelected(filtro)}
                        >
                            {filtro.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

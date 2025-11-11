'use client';

import React, { useState, useRef, useEffect } from "react";
import { Tooltip } from "@/components/ui/tooltip";
import { FaFilter } from "react-icons/fa";
import { useTonHect } from "@/context/context.dashbord.ton.hect";
import Button from "./Button";

export default function FiltroMesDropdown({ className = "w-10 h-10 rounded-full bg-brand-500 hover:bg-brand-600 border border-blue-300 flex items-center justify-center transition" }: { className?: string }) {
    const { states, libs } = useTonHect();
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement | null>(null);

    const meses = [
        { nome: "Todos os meses", value: 0 },
        { nome: "Janeiro", value: 1 },
        { nome: "Fevereiro", value: 2 },
        { nome: "Março", value: 3 },
        { nome: "Abril", value: 4 },
        { nome: "Maio", value: 5 },
        { nome: "Junho", value: 6 },
        { nome: "Julho", value: 7 },
        { nome: "Agosto", value: 8 },
        { nome: "Setembro", value: 9 },
        { nome: "Outubro", value: 10 },
        { nome: "Novembro", value: 11 },
        { nome: "Dezembro", value: 12 },
    ];

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (!containerRef.current?.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleMesSelect = (mes: number) => {
        libs.filterTonHect(undefined, { mes, nome: "" });
        setOpen(false);
    };

    return (
        <div ref={containerRef} className={`relative ${className}`}>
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
                    {meses.map(mes => (
                        <li
                            key={mes.value}
                            className={`px-4 py-2 cursor-pointer hover:bg-blue-100 ${
                                states.filtroMes?.mes === mes.value ? "bg-blue-200 font-semibold" : ""
                            }`}
                            onClick={() => handleMesSelect(mes.value)}
                        >
                            {mes.nome}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

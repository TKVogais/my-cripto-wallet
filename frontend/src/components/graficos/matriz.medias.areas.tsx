'use client'

import { useMediasColheitas } from "@/context/context.dashbord.media.colheita";
import React, { useEffect } from "react";

const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

// Função de cor conforme valor
const getColor = (valor: number) => {
    if (valor === 0 || isNaN(valor)) return "text-gray-300"; // sem dados
    if (valor <= 23.4) return "text-red-600";     // Baixo
    if (valor <= 25.5) return "text-yellow-600";  // Médio
    if (valor <= 28.5) return "text-green-600";   // Alto
    return "text-blue-600";                       // Muito alto
};

export default function MatrizColheita() {
    const { states, libs } = useMediasColheitas()
    const dados = states.mediasFiltered

    useEffect(() => {
        const loadMedias = async () => {
            await libs.loadMediasColheitas(false)
        }
        loadMedias()
        
    }, [])



    return (
        <table className="w-full table-fixed border-collapse text-center">
            <thead>
                <tr>
                    <th className="p-2 border w-[6%]">Área</th>
                    {MESES.map(mes => (
                        <th key={mes} className="p-2 border w-[7.5%]">{mes}</th>
                    ))}
                    <th className="p-2 border w-[7.5%]">Total</th>
                </tr>
            </thead>
            <tbody>
                {dados.map((linha) => (
                    <tr key={linha.area} className="hover:bg-blue-50">
                        {/* Coluna da área */}
                        <td className="p-1 border font-extrabold">{linha.area}</td>

                        {/* Colunas dos meses */}
                        {linha.values.map((valor, idx) => {
                            const color = getColor(valor);
                            return (
                                <td key={idx} className={`p-1 border font-extrabold ${color}`}>
                                    {valor === 0 ? "-" : valor.toFixed(1)}
                                </td>
                            );
                        })}


                    </tr>
                ))}
            </tbody>
        </table>
    );
}

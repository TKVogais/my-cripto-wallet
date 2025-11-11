"use client";

import { usePrev } from "@/context/context.dashbord.prev";
import { PrevisaoRealizadoEntry, SemanaDataPR, TodasSemanas } from "@/types/types.dashboard.previsao";
import React, { useEffect, useState } from "react";

export default function CorteCoracaoChart() {
  const { states } = usePrev();
  const [animValues, setAnimValues] = useState<number[][]>(() =>
    (states.dataprevrealizado ?? [])
      .flatMap((ano: PrevisaoRealizadoEntry) =>
        (ano.semanas ?? []).map(() => [0, 0])
      )
  );

  useEffect(() => {
    if (!states.dataprevrealizado?.length) return;

    const newAnimValues = states.dataprevrealizado.flatMap((ano: PrevisaoRealizadoEntry) =>
      ano.semanas.map(() => [0, 0])
    );

    setAnimValues(newAnimValues);

    const timeout = setTimeout(() => {
      setAnimValues(
        states.dataprevrealizado.flatMap((ano: PrevisaoRealizadoEntry) =>
          ano.semanas.map((s: SemanaDataPR) => [s.valores.previsto, s.valores.realizado])
        )
      );
    }, 200);

    return () => clearTimeout(timeout);
  }, [states.dataprevrealizado]);

  if (!states.dataprevrealizado?.length) {
    return (
      <div className="text-gray-500 text-center py-10">
        Carregando dados do gráfico...
      </div>
    );
  }

  // Flatten todos os dados de uma vez
  const todasSemanas: TodasSemanas[] = states.dataprevrealizado.flatMap((ano: PrevisaoRealizadoEntry) =>
    ano.semanas.map((s: SemanaDataPR) => ({
      ...s,
      ano: ano.ano,
    }))
  );

  const maxValor = Math.max(
    ...todasSemanas.flatMap((s: SemanaDataPR) => [s.valores.previsto, s.valores.realizado]),
    1
  );

  const MAX_BAR_HEIGHT = 150;

  return (
    <div
      className="flex flex-row items-end justify-start w-full"
      style={{
        flexWrap: "nowrap",
        overflow: "hidden",
        whiteSpace: "nowrap",
        boxSizing: "border-box",
        gap: "0px",
      }}
    >
      {todasSemanas.map((item: TodasSemanas, index: number) => {
        const [previsto, realizado] = animValues[index] ?? [0, 0];
        const previstoH = (previsto / maxValor) * MAX_BAR_HEIGHT;
        const realizadoH = (realizado / maxValor) * MAX_BAR_HEIGHT;
        const isPositive = item.variacao >= 0;

        return (
          <div
            key={`${item.ano}-${index}`}
            className="flex flex-col items-center select-none relative"
            style={{
              display: "inline-flex",
              width: "calc(100% / 12 - 2px)", // mantém proporção visual
              minWidth: "48px",
            }}
          >
            {/* Variação */}
            {item.valores.realizado > 0 &&
              <div
                className={`text-xs font-bold mb-6 ${item.variacao === 0
                  ? "text-transparent"
                  : isPositive
                    ? "text-green-600"
                    : "text-red-600"
                  }`}
              >
                {item.variacao !== 0 &&
                  `${isPositive ? "▲" : "▼"} ${Math.abs(item.variacao).toFixed(2)}%`}
              </div>
            }

            {/* Barras */}
            <div className="flex w-5/6 justify-between items-end relative">
              {/* Realizado */}
              <div className="flex-1 relative">
                <div className="absolute -top-5 w-full text-center text-[12px] font-semibold text-gray-900">
                  {Number(item.valores.previsto / 1000).toFixed(0)}
                </div>
                <div
                  className="bg-blue-300 transition-all duration-700 ease-out w-full"
                  style={{
                    height: `${previstoH}px`,
                    transform: "scaleX(1)",
                    transformOrigin: "bottom",
                    borderRadius: "4px 4px 0 0",
                  }}
                />
              </div>

              {/* Previsto */}
              <div className="flex-1 relative">
                <div className="absolute -top-5 w-full text-center text-[12px] font-semibold text-gray-900">
                  {item.valores.realizado ? Number(item.valores.realizado / 1000).toFixed(0) : ""}
                </div>
                <div
                  className="bg-blue-600 transition-all duration-700 ease-out w-full"
                  style={{
                    height: `${realizadoH}px`,
                    transform: "scaleX(1)",
                    transformOrigin: "bottom",
                    borderRadius: "4px 4px 0 0",
                  }}
                />
              </div>
            </div>

            {/* Mês + ano */}
            <div className="text-[14px] mt-0.5 text-gray-700 font-medium">
              {item.mes}
            </div>
            <div className="text-[11px] text-gray-500 -mt-1">{item.ano}</div>
          </div>
        );
      })}
    </div>
  );
}

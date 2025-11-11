'use client'

import { usePrev } from "@/context/context.dashbord.prev";
import React, { useEffect, useRef, useState } from "react";
import BarraCor from "../teste";

interface PropsChart {
  mode: "previsao" | "coracoes"
}

export default function CorteCoracaoChart({ mode }: PropsChart) {
  const { states, libs } = usePrev();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerHeight, setContainerHeight] = useState(0);
  const [animValues, setAnimValues] = useState<number[][]>([]);
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    valor: number;
    variacao: number;
    visible: boolean;
  }>({ x: 0, y: 0, valor: 0, variacao: 0, visible: false });

  useEffect(() => {
    libs.loadPrevisao(false, mode);
    
  }, []);

  // Atualiza o tamanho do container
  useEffect(() => {
    if (!containerRef.current) return;
    const updateHeight = () => setContainerHeight(containerRef.current?.clientHeight ?? 0);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Atualiza os valores animados quando os dados chegam
  useEffect(() => {
    if (!states.data?.length) return;
    const timeout = setTimeout(() => {
      setAnimValues(states.data.map((ano) => ano.semanas.map((s) => s.valor)));
    }, 150);
    return () => clearTimeout(timeout);
  }, [states.data]);

  const maxValor = Math.max(
    0,
    ...(states.data ?? []).flatMap((ano) => ano.semanas.map((s) => s.valor))
  );

  const totalSemanas = (states.data ?? []).reduce((acc, ano) => acc + ano.semanas.length, 0);

  // --- Render ---
  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-end overflow-hidden ml-2"
    >
      {Array.isArray(states.data) && states.data.length > 0 ? (
        // --- Gráfico real ---
        states.data.map((ano, anoIndex) => {
          const proporcaoAno = ano.semanas.length / totalSemanas;
          const bgColor = anoIndex % 2 === 0 ? "bg-white" : "bg-gray-50";

          return (
            <div
              key={ano.ano}
              className={`flex flex-col items-center justify-end ${bgColor}`}
              style={{
                flexBasis: `${proporcaoAno * 100}%`,
                flexGrow: proporcaoAno,
              }}
            >
              <div className="flex w-full items-end justify-between">
                {ano.semanas.map((item, semIndex) => {
                  const barHeight =
                    ((animValues[anoIndex]?.[semIndex] ?? 0) / maxValor) *
                    containerHeight *
                    0.5555;
                  const isPositive = item.variacao >= 0;

                  return (
                    <div
                      key={`bar${semIndex}`}
                      className="flex flex-col items-center flex-1 select-none relative"
                      onMouseMove={(e) => {
                        const rect =
                          containerRef.current?.getBoundingClientRect() ?? { left: 0, top: 0 };
                        setTooltip({
                          x: e.clientX - rect.left,
                          y: e.clientY - rect.top,
                          valor: item.valor,
                          variacao: item.variacao,
                          visible: true,
                        });
                      }}
                      onMouseLeave={() =>
                        setTooltip((prev) => ({ ...prev, visible: false }))
                      }
                    >
                      <div
                        className={`text-xs font-bold mb-1 ${item.variacao === 0
                          ? "text-gray-400" // cinza quando for zero
                          : isPositive
                            ? "text-green-600"
                            : "text-red-600"
                          }`}
                      >
                        {item.variacao === 0
                          ? `${item.variacao.toFixed(2)}%`
                          : `${isPositive ? "▲" : "▼"} ${Math.abs(item.variacao).toFixed(2)}%`}
                      </div>


                      <div className="text-[13px] font-semibold text-gray-900 mb-1">
                        {item.valor.toLocaleString("pt-BR")}
                      </div>

                      <button
                        type="button"
                        className="w-full focus:outline-none"
                        style={{
                          background: "transparent",
                          border: "none",
                          padding: 0,
                          margin: 0,
                          cursor: "pointer",
                        }}
                        onClick={() => {libs.filterCoracoesSemana(undefined, item.semana)}} // ⚡️ ação opcional
                      >
                        <BarraCor hex={item.cor} barHeight={barHeight} />
                      </button>
                      <div className="text-[12px] font-semibold mt-2 text-gray-700 font-medium">
                        {item.semana}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="text-[13px] mt-3 font-semibold text-gray-900 border-t border-gray-300 pt-1 w-full text-center">
                {ano.ano}
              </div>
            </div>
          );
        })
      ) : (
        // --- Skeleton Loading ---
        <div className="flex w-full h-full items-end justify-between space-x-2 px-2">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center flex-1">
              <div className="w-5/6 h-16 bg-gray-300 rounded-t-sm animate-pulse mb-2"></div>
              <div className="h-4 w-6 bg-gray-200 rounded animate-pulse"></div>
            </div>
          ))}
        </div>
      )}

      {tooltip.visible && (
        <div
          className="absolute z-50 px-2 py-1 text-xs bg-gray-800 text-white rounded shadow-md pointer-events-none transition-all duration-100"
          style={{
            left: tooltip.x,
            top: tooltip.y - 40,
            transform: "translateX(-50%)",
            whiteSpace: "nowrap",
          }}
        >
          <div>
            <span className="font-semibold">Valor:</span>{" "}
            {tooltip.valor.toLocaleString("pt-BR")}
          </div>
          <div
            className={`${tooltip.variacao >= 0 ? "text-green-400" : "text-red-400"}`}
          >
            {tooltip.variacao >= 0 ? "▲" : "▼"} {Math.abs(tooltip.variacao).toFixed(2)}%
          </div>
        </div>
      )}
    </div>
  );
}

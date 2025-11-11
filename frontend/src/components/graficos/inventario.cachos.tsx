'use client';

import React, { useEffect, useRef, useState } from "react";
import BarraCor from "../teste";
import { useInventario } from "@/context/context.dashbord.invent";
import { useSidebar } from "@/context/SidebarContext";

export default function InventarioCachos() {
  const { states, libs } = useInventario();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { isExpanded} = useSidebar()
  const [containerHeight, setContainerHeight] = useState(0);
  const [animValues, setAnimValues] = useState<number[]>([]);
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    valor: number;
    area: string;
    fita: string;
    visible: boolean
  }>({ x: 0, y: 0, valor: 0, fita: "", area: "", visible: false });

  const MAX_BARRAS = 400; // Limite máximo de barras renderizadas

  // Carrega inventário
  useEffect(() => {
    const loadInventario = async ()=>{
      await libs.loadInventario(false);
    }
    loadInventario()
    
  }, []);

  // Atualiza o tamanho do container dinamicamente
  useEffect(() => {
    if (!containerRef.current) return;
    const updateHeight = () =>
      setContainerHeight(containerRef.current?.clientHeight ?? 0);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);


  // Atualiza valores animados quando os dados chegam
  useEffect(() => {
    if (!states.dataFiltered?.length) return;
    const timeout = setTimeout(() => {
      setAnimValues(states.dataFiltered.map((item) => item.total));
    }, 150);
    return () => clearTimeout(timeout);
  }, [states.dataFiltered]);

  const dadosFiltrados = (states.dataFiltered ?? []).slice(0, MAX_BARRAS);
  const maxValor = Math.max(0, ...dadosFiltrados.map((i) => i.total));
  const maxWidth = isExpanded ? 1000 : 1200;

  // Cálculos dinâmicos de espaçamento e largura
  const totalBarras = dadosFiltrados.length || 1;
  const availableWidth = maxWidth - 80; // margem lateral
  const barSpacing = Math.max(2, availableWidth * 0.010); // espaçamento mínimo relativo
  const baseBarWidth = Math.max(10, (availableWidth - totalBarras * barSpacing) / totalBarras)
  const barWidth = baseBarWidth

  // --- Render ---
  return (
    <div
      ref={containerRef}
      className={`relative max-w-[${maxWidth}px] h-full flex items-end flex-nowrap overflow-x-auto px-1`}
    >

      {Array.isArray(dadosFiltrados) && dadosFiltrados.length > 0 ? (
        dadosFiltrados.map((item, index) => {
          const barHeight =
            ((animValues[index] ?? 0) / maxValor) * containerHeight * 0.7;

          return (
            <div
              key={item.idinventario}
              className="flex flex-col items-center select-none"
              style={{ minWidth: `${barWidth}px`, margin: `0 ${barSpacing / 2}px` }}
              onMouseMove={(e) => {
                const rect = containerRef.current?.getBoundingClientRect() ?? { left: 0, top: 0 };
                setTooltip({
                  x: e.clientX - rect.left,
                  y: e.clientY - rect.top,
                  valor: item.total,
                  fita: item.fita,
                  area: item.area,
                  visible: true,
                });
              }}
              onMouseLeave={() =>
                setTooltip((prev) => ({ ...prev, visible: false }))
              }
            >
              <div className="text-[13px] font-semibold text-gray-900 mb-1">
                {item.total.toLocaleString("pt-BR")}
              </div>

              <BarraCor hex={item.cor} barHeight={barHeight} barWidth={barWidth} />

              <div className="text-[12px] font-medium mt-2 text-gray-700">
                {item.area}
              </div>
            </div>
          );
        })
      ) : (
        // Skeleton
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
          className="absolute z-50 px-2 py-1 text-xs bg-gray-600 text-white rounded shadow-md pointer-events-none transition-all duration-100"
          style={{
            left: tooltip.x,
            top: tooltip.y - 80,
            transform: "translateX(-50%)",
            whiteSpace: "nowrap",
          }}
        >
          <div>
            <span className="font-semibold">Valor:</span>{" "}
            {tooltip.valor.toLocaleString("pt-BR")}
          </div>
          <div>
            <span className="font-semibold">Área:</span> {tooltip.area}
          </div>
          <div>
            <span className="font-semibold">Fita:</span> {tooltip.fita}
          </div>
        </div>
      )}
    </div>
  );

}

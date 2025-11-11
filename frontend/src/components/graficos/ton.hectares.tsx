'use client';

import { useTonHect } from "@/context/context.dashbord.ton.hect";
import React, { useEffect, useRef, useState } from "react";

const getCorPorValor = (valor: number) => {
  if (valor < 40) return "bg-red-600";
  if (valor < 50) return "bg-yellow-400";
  if (valor < 60) return "bg-green-600";
  return "bg-blue-600";
};

export default function ToneladasHectares() {
  const { states, libs } = useTonHect();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [/* _animValues */, setAnimValues] = useState<number[]>([]);
  const [tooltip, setTooltip] = useState({
    x: 0,
    y: 0,
    valor: 0,
    area: "",
    visible: false,
  });

  useEffect(() => {
    const loadTonHectares = async ()=>{
      await libs.loadTonHect(false);
    }
    loadTonHectares()
    
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const updateWidth = () =>
      setContainerWidth(containerRef.current?.clientWidth ?? 0);
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (states.tonHectaresFiltered.length === 0) return;
    setAnimValues(states.tonHectaresFiltered.map(() => 0));
    const timeout = setTimeout(() => {
      setAnimValues(states.tonHectaresFiltered.map((i) => Number(i.totalkg)));
    }, 300);
    return () => clearTimeout(timeout);
  }, [states.tonHectaresFiltered]);

  // --- Escala baseada no maior valor do conjunto filtrado ---
  const maxValor = Math.max(
    ...states.tonHectaresFiltered.map((i) => Number(i.totalkg) || 0),
    1
  ) + 20;

  const dadosOrdenados = [...states.tonHectaresFiltered].sort((a, b) => {
    const numA = parseInt(a.area.replace(/\D/g, "")) || 0;
    const numB = parseInt(b.area.replace(/\D/g, "")) || 0;
    return numA - numB;
  });

  return (
    <div className="relative w-full h-full flex flex-col gap-2 p-2">
      {/* 🔽 Dropdown suspenso de filtro */}

      {/* 📊 Gráfico */}
      <div
        ref={containerRef}
        className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      >
        {dadosOrdenados.map((item, index) => {
          const valor = Number(item.totalkg);
          const proporcao = valor / maxValor;
          const barWidth = Math.max(proporcao * (containerWidth * 0.9), 2);
          const cor = getCorPorValor(valor);

          return (
            <div
              key={`${item.area}-${index}`}
              className="flex items-center w-full cursor-pointer gap-1"
              onMouseMove={(e) => {
                const rect = containerRef.current?.getBoundingClientRect() ?? {
                  left: 0,
                  top: 0,
                };
                setTooltip({
                  x: e.clientX - rect.left,
                  y: e.clientY - rect.top,
                  valor,
                  area: item.area,
                  visible: true,
                });
              }}
              onMouseLeave={() =>
                setTooltip((prev) => ({ ...prev, visible: false }))
              }
            >
              {/* Nome da área */}
              <div className="min-w-[35px] text-[18px] font-semibold text-gray-800 text-left">
                {item.area}
              </div>

              {/* Barra + Valor */}
              <div className="flex-1 flex items-center relative h-[26px] bg-gray-100 rounded overflow-visible">
                <div
                  className={`transition-all duration-700 ease-out rounded-l ${cor}`}
                  style={{
                    width: `${barWidth}px`,
                    height: "100%",
                  }}
                />
                <div
                  className="absolute text-md font-extrabold text-gray-800"
                  style={{
                    left: `${barWidth + 6}px`,
                    whiteSpace: "nowrap",
                  }}
                >
                  {(Math.ceil(valor * 10) / 10).toFixed(1)}
                </div>
              </div>
            </div>
          );
        })}

        {/* Tooltip */}
        {tooltip.visible && (
          <div
            className="absolute z-50 px-2 py-1 text-xs bg-gray-700 text-white rounded shadow-md pointer-events-none transition-all duration-100"
            style={{
              left: tooltip.x + 15,
              top: tooltip.y - 20,
              whiteSpace: "nowrap",
            }}
          >
            <div>
              <span className="font-semibold">Área:</span> {tooltip.area}
            </div>
            <div>
              <span className="font-semibold">Valor:</span>{" "}
              {tooltip.valor.toFixed(2)} t/ha
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

'use client'

import React, { useEffect, useRef, useState } from "react";

interface AreaData {
  nome: string;
  valor: number;
}

interface SemanaData {
  semana: number;
  areas: AreaData[];
}

interface AnoData {
  ano: number;
  semanas: SemanaData[];
}

// 🔹 MOCK DE DADOS
const dataMock: AnoData[] = [
  {
    ano: 2024,
    semanas: [
      { semana: 1, areas: Array.from({ length: 10 }, (_, i) => ({ nome: `Área ${i + 1}`, valor: Math.floor(Math.random() * 5000 + 500) })) },
      { semana: 2, areas: Array.from({ length: 12 }, (_, i) => ({ nome: `Área ${i + 1}`, valor: Math.floor(Math.random() * 5000 + 500) })) },
      { semana: 3, areas: Array.from({ length: 15 }, (_, i) => ({ nome: `Área ${i + 1}`, valor: Math.floor(Math.random() * 5000 + 500) })) },
    ],
  },
  {
    ano: 2025,
    semanas: [
      { semana: 1, areas: Array.from({ length: 8 }, (_, i) => ({ nome: `Área ${i + 1}`, valor: Math.floor(Math.random() * 5000 + 500) })) },
      { semana: 2, areas: Array.from({ length: 15 }, (_, i) => ({ nome: `Área ${i + 1}`, valor: Math.floor(Math.random() * 5000 + 500) })) },
      { semana: 3, areas: Array.from({ length: 10 }, (_, i) => ({ nome: `Área ${i + 1}`, valor: Math.floor(Math.random() * 5000 + 500) })) },
    ],
  },
];

export default function AreaGroupedChart() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerHeight, setContainerHeight] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [animValues, setAnimValues] = useState(
    dataMock.map(ano => ano.semanas.map(sem => sem.areas.map(() => 0)))
  );
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    ano: number;
    semana: number;
    area: string;
    valor: number;
    visible: boolean;
  }>({ x: 0, y: 0, ano: 0, semana: 0, area: '', valor: 0, visible: false });

  const maxValor = Math.max(
    ...dataMock.flatMap(ano => ano.semanas.flatMap(sem => sem.areas.map(a => a.valor)))
  );

  // 🔹 Detecta dimensões do container
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setContainerHeight(containerRef.current.clientHeight);
        setContainerWidth(containerRef.current.clientWidth);
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // 🔹 Animação das barras
  useEffect(() => {
    const timeout = setTimeout(() => {
      setAnimValues(dataMock.map(ano => ano.semanas.map(sem => sem.areas.map(a => a.valor))));
    }, 100);
    return () => clearTimeout(timeout);
  }, []);

  // 🔹 Calcula número total de barras para definir largura responsiva
  const totalBars = dataMock.reduce(
    (acc, ano) => acc + ano.semanas.reduce((sAcc, sem) => sAcc + sem.areas.length, 0),
    0
  );

  const barGap = 4; // px
  const minBarWidth = 20; // px mínimo
  const barWidth = Math.max(minBarWidth, containerWidth / totalBars - barGap);

  return (
    <div className="w-full h-full relative overflow-x-auto overflow-y-hidden">
      <div className="flex h-full" ref={containerRef}>
        {dataMock.map((ano, anoIndex) => {
          const bgColor = anoIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50';

          return (
            <div key={ano.ano} className={`flex flex-col items-center justify-end ${bgColor} p-1 h-full min-w-max`}>
              {/* Semanas */}
              <div className="flex items-end h-full">
                {ano.semanas.map((semana, semIndex) => (
                  <div key={semana.semana} className="flex flex-col items-center justify-end h-full min-w-max">
                    <div className="flex items-end" style={{ gap: `${barGap}px` }}>
                      {semana.areas.map((area, areaIndex) => {
                        const barHeight = (animValues[anoIndex][semIndex][areaIndex] / maxValor) * containerHeight * 0.6;
                        return (
                          <div
                            key={area.nome}
                            className="flex flex-col items-center justify-end cursor-pointer"
                            style={{ width: `${barWidth}px` }}
                            onMouseMove={(e) => {
                              const rect = containerRef.current?.getBoundingClientRect() ?? { left: 0, top: 0 };
                              setTooltip({
                                x: e.clientX - rect.left,
                                y: e.clientY - rect.top,
                                ano: ano.ano,
                                semana: semana.semana,
                                area: area.nome,
                                valor: area.valor,
                                visible: true,
                              });
                            }}
                            onMouseLeave={() => setTooltip(prev => ({ ...prev, visible: false }))}
                          >
                            {/* Valor acima da barra */}
                            <div className="text-[10px] mb-1 text-gray-800 font-semibold truncate">
                              {area.valor.toLocaleString('pt-BR')}
                            </div>
                            {/* Barra */}
                            <div
                              className="bg-yellow-400 rounded-t transition-all duration-700 ease-out"
                              style={{ height: `${barHeight}px` }}
                            />
                            {/* Nome da área abaixo da barra */}
                            <div className="text-[10px] mt-1 text-gray-700 text-center truncate">
                              {area.nome}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    {/* Número da semana */}
                    <div className="text-[11px] mt-1 text-gray-700 font-medium text-center">
                      {semana.semana}
                    </div>
                  </div>
                ))}
              </div>
              {/* Ano */}
              <div className="text-[13px] mt-2 font-semibold text-gray-900 border-t border-gray-300 pt-2 w-full text-center">
                {ano.ano}
              </div>
            </div>
          );
        })}
      </div>

      {/* Tooltip */}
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
          <div><span className="font-semibold">Ano:</span> {tooltip.ano}</div>
          <div><span className="font-semibold">Semana:</span> {tooltip.semana}</div>
          <div><span className="font-semibold">Área:</span> {tooltip.area}</div>
          <div><span className="font-semibold">Valor:</span> {tooltip.valor.toLocaleString('pt-BR')}</div>
        </div>
      )}
    </div>
  );
}

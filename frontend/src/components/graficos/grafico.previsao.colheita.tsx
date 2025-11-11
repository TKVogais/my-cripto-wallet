import React from "react";

type BarData = {
  color: string;
  areas: DataArea[];
  percentage: number;
  label?: string;
};

type DataArea = {
  area: string;
  value: number;
};

type YearBarGroup = {
  ano: number;
  barData: BarData[];
};

const sampleData: YearBarGroup[] = [
  {
    ano: 2024,
    barData: [
      {
        color: "#3b82f6",
        percentage: 80,
        label: "29",
        areas: [
          { area: "N1", value: 200 },
          { area: "N2", value: 100 },
          { area: "N3", value: 100 },
          { area: "N4", value: 100 },
          { area: "N5", value: 100 },
          { area: "N6", value: 100 },
          { area: "N7", value: 100 },
          { area: "N8", value: 100 },
          { area: "N9", value: 100 },
          { area: "N10", value: 100 },
        ],
      },
    ],
  },
];

export function GraficoCorteCoracaoArea() {
  const totalHeight = 220;
  const paddingVertical = 4 + 4 + 4;
  const headerHeight = 24;
  const height = totalHeight - paddingVertical - headerHeight -20;

  // Extrai todas as áreas individualmente
  const allBars = sampleData.flatMap((group) =>
    group.barData.flatMap((bar) =>
      bar.areas.map((area) => ({
        ...area,
        barMeta: {
          percentage: bar.percentage,
          label: bar.label,
          color: bar.color,
        },
      }))
    )
  );

  const maxVal = Math.max(...allBars.map((d) => d.value));
  const numberOfBars = allBars.length;
  const gap = 4;
  const barWidth = 6;

  return (
    <div className="bg-gray-50 rounded-md w-full h-[] pl-2 pr-2 pt-2 pb-1">
      {/* Scroll horizontal */}
      <div className="overflow-x-auto">
        <div
          className="flex items-end h-[180px] pb-1"
          style={{
            gap: `${gap}px`,
            minWidth: `${numberOfBars * (barWidth + gap)}px`,
          }}
        >
          {allBars.map(({ area, value, barMeta }, i) => {
            const barHeight = (value / maxVal) * height;
            const isPositive = barMeta.percentage > 0;
            const isZero = barMeta.percentage === 0;
            const percColor = isPositive
              ? "text-green-600"
              : !isZero
              ? "text-red-600"
              : "text-gray-600";
            const arrow = isPositive ? "▲" : !isZero ? "▼" : "";
            const showGroupInfo =
              i === 0 || allBars[i - 1].barMeta.label !== barMeta.label;

            return (
              <div
                key={i}
                className="flex flex-col items-center"
                style={{ width: `${barWidth}px`, minWidth: `${barWidth}px` }}
              >
                {showGroupInfo && (
                  <>
                    <div
                      className={`-mb-0.5 font-semibold text-xs flex items-center space-x-1 ${percColor}`}
                    >
                      <span>{arrow}</span>
                      <span>
                        {`${barMeta.percentage > 0 ? "+" : barMeta.percentage < 0 ? "-" : ""}${Math.abs(
                          barMeta.percentage
                        )}%`}
                      </span>
                    </div>
                    <div className="mb-1 text-sm font-semibold text-gray-700">
                      {barMeta.label}
                    </div>
                  </>
                )}

                {/* Barra individual da área */}
                <div
                  className="w-full rounded-t"
                  style={{
                    height: `${barHeight-20}px`,
                    backgroundColor: barMeta.color,
                  }}
                />

                {/* Nome da área */}
                <div className="mt-1 text-[11px] text-center font-semibold text-gray-700 select-none">
                  {area}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Barra inferior com anos */}
      <div className="flex items-end h-[15px] text-xs font-medium text-gray-500 border-t border-gray-300 mt-1">
        {sampleData.map((grupo, index) => {
          const widthPercent =
            (grupo.barData.flatMap((b) => b.areas).length / numberOfBars) * 100;
          const hasBorder = index < sampleData.length - 1;

          return (
            <div
              key={grupo.ano}
              style={{ width: `${widthPercent}%` }}
              className={`h-full flex justify-center font-semibold items-center text-center ${
                hasBorder ? "border-r border-gray-300" : ""
              }`}
            >
              {grupo.ano}
            </div>
          );
        })}
      </div>
    </div>
  );
}

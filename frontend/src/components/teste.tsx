import React from "react";

type Props = {
    hex: string;
    barHeight: number;
    barWidth?: number
};

export default function BarraCor({ hex, barHeight, barWidth }: Props) {
    return (
        <div
            style={{
                width: barWidth ? `${barWidth}px` : "83.333%", // equivalente a w-5/6
                height: `${barHeight}px`,
                borderTopLeftRadius: "4px",
                borderTopRightRadius: "4px",
                backgroundColor: hex,
                cursor: "pointer",
                transition: "height 0.6s ease-out",
            }}
        />
    );
}

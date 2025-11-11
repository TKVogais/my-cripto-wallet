import React from "react"

interface TooltipProps {
  content: string
  position?: "top" | "bottom"
  children: React.ReactNode
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  position = "top",
  children,
}) => {
  return (
    <div className="relative inline-flex group">
      {children}
      <span
        className={`
          absolute z-50 px-2 py-1 text-xs text-white bg-gray-400 rounded-md 
          whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200
          ${position === "top" ? "bottom-full mb-2 left-1/2 -translate-x-1/2" : ""}
          ${position === "bottom" ? "top-full mt-2 left-1/2 -translate-x-1/2" : ""}
        `}
      >
        {content}
      </span>
    </div>
  )
}

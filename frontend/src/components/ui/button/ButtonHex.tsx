import React, { ReactNode, CSSProperties, useMemo } from "react";

interface ButtonProps {
  children: ReactNode;
  size?: "sm" | "md";
  variant?: "primary" | "outline" | "red" | "green" | "orange" | "custom";
  color?: string; // Cor de fundo (hex, rgb, nome CSS)
  textColor?: string; // 🔹 Nova prop: cor do texto
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  className?: string;
}

/** Utilitário para escurecer uma cor */
function darkenColor(color: string, amount = 0.1): string {
  try {
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return color;
    ctx.fillStyle = color;
    const computed = ctx.fillStyle;
    const rgb = computed.match(/\d+/g);
    if (!rgb) return color;
    const [r, g, b] = rgb.map(Number);
    const darker = (c: number) => Math.max(0, Math.floor(c * (1 - amount)));
    return `rgb(${darker(r)}, ${darker(g)}, ${darker(b)})`;
  } catch {
    return color;
  }
}

const ButtonHex: React.FC<ButtonProps> = ({
  children,
  size = "md",
  variant = "primary",
  color,
  textColor, // nova prop
  startIcon,
  endIcon,
  onClick,
  className = "",
  disabled = false,
}) => {
  /** Tamanhos */
  const sizeStyles: Record<string, CSSProperties> = {
    sm: { padding: "10px 16px", fontSize: "0.875rem" },
    md: { padding: "12px 20px", fontSize: "0.9rem" },
  };

  /** Variantes padrão */


  const variantStyle = useMemo(() => {
    const variants: Record<string, CSSProperties> = {
      primary: { backgroundColor: "#2563eb", color: "#fff" },
      outline: { backgroundColor: "#fff", color: "#374151", border: "1px solid #d1d5db" },
      green: { backgroundColor: "#16a34a", color: "#fff" },
      red: { backgroundColor: "#dc2626", color: "#fff" },
      orange: { backgroundColor: "#f97316", color: "#fff" },
      custom: { backgroundColor: color || "#000", color: textColor || "#fff" },
    };
    const style = variants[variant];
    // se o usuário especificar `textColor`, ela sobrescreve o padrão
    return {
      ...style,
      ...(variant === "custom" && color ? { backgroundColor: color } : {}),
      ...(textColor ? { color: textColor } : {}),
    };
  }, [variant, color, textColor]);

  /** Estilo base + animação */
  const baseStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontWeight: 500,
    borderRadius: "8px",
    transition: "all 0.25s ease",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    border: variant === "outline" ? "1px solid #d1d5db" : "none",
    transform: "scale(0.95)",
    animation: "buttonFadeIn 0.25s ease forwards",
  };

  const finalStyle: CSSProperties = {
    ...baseStyle,
    ...sizeStyles[size],
    ...variantStyle,
  };

  /** CSS adicional */
  const extraStyles = `
    button:hover:not(:disabled) {
      transform: scale(1.02);
    }
    @keyframes buttonFadeIn {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
  `;

  /** Hover dinâmico para cor custom */
  const hoverColor = useMemo(() => {
    if (variant === "custom" && color) return darkenColor(color, 0.15);
    return null;
  }, [variant, color]);

  return (
    <>
      <style>{extraStyles}</style>

      <button
        style={{
          ...finalStyle,
          ...(hoverColor ? { ["--hover-bg" as string]: hoverColor } : {}),
        }}
        onClick={onClick}
        disabled={disabled}
        className={className}
        onMouseEnter={(e) => {
          if (hoverColor) (e.currentTarget.style.backgroundColor = hoverColor);
        }}
        onMouseLeave={(e) => {
          if (hoverColor) (e.currentTarget.style.backgroundColor = color || "#000");
        }}
      >
        {startIcon && <span style={{ display: "flex", alignItems: "center" }}>{startIcon}</span>}
        {children}
        {endIcon && <span style={{ display: "flex", alignItems: "center" }}>{endIcon}</span>}
      </button>
    </>
  );
};

export default ButtonHex;

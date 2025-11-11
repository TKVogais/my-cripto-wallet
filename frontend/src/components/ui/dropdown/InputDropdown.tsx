'use client'

import React, { useRef, useState } from "react"
import { Dropdown } from "./Dropdown"
import { DropdownItem } from "./DropdownItem"
import Badge from "../badge/Badge"
import { colors } from "@/lib/colors"

const badgeColorClasses: Record<string, string> = {
  success: "bg-green-100 text-green-800",
  warning: "bg-yellow-100 text-yellow-800",
  error: "bg-red-100 text-red-800",
}

interface InputDropdownProps {
  type?: string
  id?: string
  name?: string
  badge?: boolean
  value: string
  placeholder?: string
  defaultValue?: string | number
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  className?: string
  min?: string
  max?: string
  step?: number
  disabled?: boolean
  success?: boolean
  error?: boolean
  hint?: string
  options: string[]
  onSelect: (newValue: string) => void
}

export default function InputDropdown({
  type = "text",
  id,
  name,
  placeholder,
  defaultValue,
  onChange,
  className = "",
  min,
  max,
  step,
  badge = false,
  disabled = false,
  success = false,
  error = false,
  hint,
  value = "",
  options,
  onSelect,
}: InputDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const toggleDropdown = () => {
    if (!disabled) setIsOpen((prev) => !prev)
  }

  const closeDropdown = () => setIsOpen(false)

  // Obtem o nome da cor semântica (success, warning, etc)
  const badgeSemanticColor = colors[value as keyof typeof colors]
  // Mapeia para classes Tailwind (bg + text)
  const colorClasses = badgeColorClasses[badgeSemanticColor] ?? ""
  const [bgColor, textColor] = colorClasses.split(" ")

  // Classes base
  let inputClasses = `h-11 w-full rounded-lg border appearance-none px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 focus:outline-hidden focus:ring-3 dark:placeholder:text-white/30 dark:focus:border-brand-800 ${className}`

  if (disabled) {
    inputClasses += ` text-gray-500 border-gray-300 cursor-not-allowed dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700`
  } else if (error) {
    inputClasses += ` text-error-800 border-error-500 focus:ring-error-500/10  dark:text-error-400 dark:border-error-500`
  } else if (success) {
    inputClasses += ` text-success-500 border-success-400 focus:ring-success-500/10 focus:border-success-300  dark:text-success-400 dark:border-success-500`
  } else {
    inputClasses += ` border-gray-300 focus:border-brand-300 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800`
  }

  return (
    <div className="relative">
      <input
        type={type}
        id={id}
        name={name}
        placeholder={placeholder}
        defaultValue={defaultValue}
        onClick={toggleDropdown}
        onChange={onChange}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        className={`${inputClasses} ${bgColor ?? ''} ${textColor ?? ''} cursor-pointer`}
        value={value}
        readOnly
        ref={inputRef}
      />

      {/* Hint opcional */}
      {hint && (
        <p
          className={`mt-1.5 text-xs ${error
            ? "text-error-500"
            : success
              ? "text-success-500"
              : "text-gray-500"
            }`}
        >
          {hint}
        </p>
      )}

      {/* Dropdown */}
      <Dropdown
        isOpen={isOpen}
        onClose={closeDropdown}
        className="w-full absolute z-10 mt-2 bg-white rounded shadow-md dark:bg-white/5"
      >
        {options.map((opt: string, idx) => (
          <DropdownItem
            key={idx}
            onItemClick={() => {
              onSelect(opt)
              closeDropdown()
            }}
            className="flex w-full font-normal text-left text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-gray-300"
          >
            {badge ?
              <Badge color={colors[opt as keyof typeof colors]}>
                {opt}
              </Badge> :
              opt
            }
          </DropdownItem>
        ))}
      </Dropdown>
    </div>
  )
}

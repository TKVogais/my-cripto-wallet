'use client'

import React, { useState } from "react"
import Image from "next/image"
import { Dropdown } from "./Dropdown"
import { DropdownItem } from "./DropdownItem"
import { Person } from "@/types/types.person" // ajuste o path conforme sua pasta

interface InputDropdownPersonProps {
    id?: string
    name?: string
    placeholder?: string
    className?: string
    disabled?: boolean
    hint?: string
    value: Person | null
    options: Person[]
    onSelect: (person: Person) => void
}

export default function InputDropdownPessoas({
    placeholder,
    className = "",
    disabled = false,
    hint,
    value,
    options,
    onSelect,
}: InputDropdownPersonProps) {
    const [isOpen, setIsOpen] = useState(false)

    const toggleDropdown = () => {
        if (!disabled) setIsOpen((prev) => !prev)
    }

    const closeDropdown = () => setIsOpen(false)

    let inputClasses =
        `h-11 w-full rounded-lg border appearance-none px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 focus:outline-hidden focus:ring-3 
     dark:placeholder:text-white/30 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800 ${className}`

    if (disabled) {
        inputClasses += " text-gray-500 border-gray-300 cursor-not-allowed dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700"
    } else {
        inputClasses += " border-gray-300 focus:border-brand-300 focus:ring-brand-500/10"
    }

    return (
        <div className="relative">
            <div
                onClick={toggleDropdown}
                className={`${inputClasses} flex items-center gap-2 cursor-pointer`}
            >
                {value ? (
                    <>
                        {value.urlimage && (
                            <div className="w-6 h-6 overflow-hidden rounded-full">
                                <Image
                                    src={value.urlimage}
                                    alt={value.name}
                                    width={24}
                                    height={24}
                                    className="object-cover"
                                />
                            </div>
                        )}
                        <span>{value.name} {value.sobrenome}</span>
                    </>
                ) : (
                    <span className="text-gray-400">{placeholder ?? "Selecione uma pessoa"}</span>
                )}
            </div>

            {hint && (
                <p className="mt-1.5 text-xs text-gray-500">
                    {hint}
                </p>
            )}

            <Dropdown
                isOpen={isOpen}
                onClose={closeDropdown}
                className="w-full absolute z-10 mt-2 bg-white rounded shadow-md dark:bg-white/5"
            >
                {options.map((person) => (
                    <DropdownItem
                        key={person.idpessoa}
                        onItemClick={() => {
                            onSelect(person)
                            closeDropdown()
                        }}
                        className="flex items-center gap-2 w-full font-normal text-left text-gray-700 rounded-lg hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10"
                    >
                        {person.urlimage && (
                            <div className="w-6 h-6 overflow-hidden rounded-full">
                                <Image
                                    src={person.urlimage}
                                    alt={person.name}
                                    width={30}
                                    height={30}
                                    className="object-cover"
                                />
                            </div>
                        )}
                        <span>{person.name} {person.sobrenome}</span>
                    </DropdownItem>
                ))}
            </Dropdown>
        </div>
    )
}

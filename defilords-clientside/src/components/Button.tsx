"use client"
import React from 'react'

type ButtonProps = {
    children?: React.ReactNode
    className: string
    onClick?: () => void
    type: "submit" | "reset" | "button"
    disabled?: boolean
    title?: string
}

const Button = ({className, children, onClick, type, disabled, title}: ButtonProps) => {
  return (
    <button type={type} disabled={disabled} title={title} className={`${className} flex items-center justify-center text-sm lg:px-4 lg:py-3 px-3 py-3 font-medium rounded-lg cursor-pointer border relative group transition`} onClick={onClick}>
        {children}
    </button>
  )
}

export default Button;
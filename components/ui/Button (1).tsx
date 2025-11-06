"use client"
import { cva, type VariantProps } from "class-variance-authority"
import type React from "react"

import { twMerge } from "tailwind-merge"
import type { ButtonHTMLAttributes, ReactNode, CSSProperties } from "react"

const buttonClasses = cva(
  "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary: "bg-primary-background text-primary-foreground hover:bg-primary-dark focus:ring-primary-light",
        secondary: "bg-secondary-light text-secondary-foreground hover:bg-secondary-dark focus:ring-secondary-light",
        outline:
          "border-2 border-primary-background text-primary-background bg-transparent hover:bg-primary-light focus:ring-primary-light",
        danger: "bg-accent-error text-primary-foreground hover:bg-red-700 focus:ring-red-500",
      },
      size: {
        small: "text-sm px-3 py-1.5",
        medium: "text-base px-4 py-2",
        large: "text-lg px-6 py-3",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "medium",
    },
  },
)

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonClasses> {
  text?: string
  text_font_size?: string
  text_font_family?: string
  text_font_weight?: string
  text_line_height?: string
  text_text_align?: string
  text_color?: string
  fill_background_color?: string
  border_border?: string
  border_border_radius?: string
  layout_gap?: string
  layout_width?: string
  padding?: string
  position?: string
  margin?: string
  children?: ReactNode
}

const Button = ({
  text = "Last 30 Days",
  text_font_size = "text-base",
  text_font_family = "Poppins",
  text_font_weight = "font-medium",
  text_line_height = "leading-relaxed",
  text_text_align = "left",
  text_color = "text-primary-background",
  fill_background_color = "bg-secondary-background",
  border_border = "1px solid #b8b8cc",
  border_border_radius = "rounded-lg",
  layout_gap,
  layout_width,
  padding,
  position,
  margin,
  variant,
  size,
  disabled = false,
  className,
  children,
  onClick,
  type = "button",
  ...props
}: ButtonProps) => {
  const customStyles: CSSProperties = {
    ...(text_font_family && !text_font_family.startsWith("font-") && { fontFamily: text_font_family }),
    ...(border_border && { border: border_border }),
    ...(layout_width && { width: layout_width }),
    ...(padding && { padding: padding }),
    ...(margin && { margin: margin }),
    ...(position && { position: position as any }),
    ...(fill_background_color && !variant ? { backgroundColor: fill_background_color.replace("bg-", "") } : {}),
  }

  const styleClasses = [
    text_font_size,
    text_font_family.startsWith("font-") ? text_font_family : "",
    text_font_weight,
    text_line_height,
    text_color,
    border_border_radius,
  ]
    .filter(Boolean)
    .join(" ")

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) {
      event.preventDefault()
      return
    }

    if (typeof onClick === "function") {
      onClick(event)
    }
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      style={customStyles}
      className={twMerge(buttonClasses({ variant, size }), styleClasses, className)}
      aria-disabled={disabled}
      {...props}
    >
      {children || text}
    </button>
  )
}

export default Button

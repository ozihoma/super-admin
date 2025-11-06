"use client"
import { cva, type VariantProps } from "class-variance-authority"
import { twMerge } from "tailwind-merge"
import { type InputHTMLAttributes, forwardRef, type CSSProperties } from "react"

const editTextClasses = cva(
  "w-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        default:
          "border border-border-accent bg-secondary-background text-primary-background focus:ring-primary-light focus:border-primary-background",
        filled: "bg-secondary-light border-0 text-primary-background focus:ring-primary-light",
        outlined:
          "border-2 border-border-accent bg-transparent text-primary-background focus:ring-primary-light focus:border-primary-background",
      },
      size: {
        small: "text-sm px-3 py-2",
        medium: "text-base px-4 py-3",
        large: "text-lg px-5 py-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "medium",
    },
  },
)

interface EditTextProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof editTextClasses> {
  placeholder?: string
  text_font_size?: string
  text_font_family?: string
  text_font_weight?: string
  text_line_height?: string
  text_text_align?: string
  text_color?: string
  fill_background_color?: string
  border_border?: string
  border_border_radius?: string
  layout_width?: string
  padding?: string
  position?: string
  label?: string
  error?: string
  helperText?: string
}

const EditText = forwardRef<HTMLInputElement, EditTextProps>(
  (
    {
      placeholder = "admin@bankina.com",
      text_font_size = "text-lg",
      text_font_family = "Poppins",
      text_font_weight = "font-normal",
      text_line_height = "leading-loose",
      text_text_align = "left",
      text_color = "text-primary-background",
      fill_background_color = "bg-secondary-background",
      border_border = "1px solid #7373ae",
      border_border_radius = "rounded-lg",
      layout_width,
      padding,
      position,
      label,
      error,
      helperText,
      variant,
      size,
      disabled = false,
      className,
      type = "text",
      ...props
    },
    ref,
  ) => {
    const customStyles: CSSProperties = {
      ...(text_font_family && !text_font_family.startsWith("font-") && { fontFamily: text_font_family }),
      ...(border_border && { border: border_border }),
      ...(layout_width && { width: layout_width }),
      ...(padding && { padding: padding }),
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
      error ? "border-accent-error focus:ring-accent-error" : "",
    ]
      .filter(Boolean)
      .join(" ")

    return (
      <div className="w-full">
        {label && <label className="block text-sm font-medium text-primary-background mb-2">{label}</label>}
        <input
          ref={ref}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          style={customStyles}
          className={twMerge(editTextClasses({ variant, size }), styleClasses, className)}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${props.id}-error` : helperText ? `${props.id}-helper` : undefined}
          {...props}
        />
        {error && (
          <p id={`${props.id}-error`} className="mt-1 text-sm text-accent-error">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${props.id}-helper`} className="mt-1 text-sm text-text-secondary">
            {helperText}
          </p>
        )}
      </div>
    )
  },
)

EditText.displayName = "EditText"

export default EditText

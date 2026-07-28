"use client"

import { forwardRef } from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "gradient"
  size?: "sm" | "md" | "lg" | "xl"
  asChild?: boolean
  loading?: boolean
  icon?: React.ReactNode
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, loading, icon, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"

    return (
      <Comp
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",

          variant === "primary" && "bg-violet text-white hover:bg-violet-dark focus-visible:ring-violet shadow-sm hover:shadow-lg hover:shadow-violet/25 active:scale-[0.98]",
          variant === "secondary" && "bg-secondary text-white hover:bg-secondary-dark focus-visible:ring-secondary shadow-sm hover:shadow-lg hover:shadow-secondary/25 active:scale-[0.98]",
          variant === "gradient" && "bg-gradient-to-r from-primary via-primary-light to-violet text-white hover:shadow-lg hover:shadow-violet/25 focus-visible:ring-violet active:scale-[0.98]",
          variant === "outline" && "border-2 border-border text-text hover:border-violet hover:text-violet focus-visible:ring-violet bg-white hover:bg-violet/5",
          variant === "ghost" && "text-text-secondary hover:text-violet hover:bg-violet/5 focus-visible:ring-violet",
          variant === "danger" && "bg-danger text-white hover:bg-red-600 focus-visible:ring-red-500 shadow-sm",

          size === "sm" && "h-9 px-4 text-sm rounded-lg",
          size === "md" && "h-11 px-5 text-sm rounded-xl",
          size === "lg" && "h-12 px-6 text-base rounded-xl",
          size === "xl" && "h-14 px-8 text-lg rounded-2xl",

          className
        )}
        {...props}
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : icon}
        {children}
      </Comp>
    )
  }
)
Button.displayName = "Button"

export { Button }
export type { ButtonProps }

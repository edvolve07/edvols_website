import { cn } from "@/lib/utils"

interface BadgeProps {
  children: React.ReactNode
  variant?: "default" | "popular" | "enterprise" | "success" | "warning" | "gradient"
  className?: string
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        variant === "default" && "bg-primary/5 text-primary border border-primary/10",
        variant === "popular" && "bg-gradient-to-r from-primary to-secondary text-white",
        variant === "enterprise" && "bg-slate-900 text-white",
        variant === "success" && "bg-emerald-50 text-emerald-700 border border-emerald-200",
        variant === "warning" && "bg-amber-50 text-amber-700 border border-amber-200",
        variant === "gradient" && "bg-gradient-to-r from-blue-500 to-purple-500 text-white",
        className
      )}
    >
      {children}
    </span>
  )
}

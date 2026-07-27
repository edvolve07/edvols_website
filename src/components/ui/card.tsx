import { cn } from "@/lib/utils"

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  glass?: boolean
  glow?: boolean
  onClick?: () => void
}

export function Card({ children, className, hover = false, glass = false, glow = false, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-2xl border border-border bg-white transition-all duration-300",
        "card-shadow",
        hover && "hover:card-shadow-lg hover:-translate-y-1 cursor-pointer",
        glass && "glass",
        glow && "hover:card-shadow-glow",
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  )
}

export function CardContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("p-6", className)}>{children}</div>
}

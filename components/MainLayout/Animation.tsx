import { cn } from "@/lib/utils"

export function AnimateContentMain({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <main className={cn("animate-in fade-in duration-300", className)}>
      {children}
    </main>
  )
}

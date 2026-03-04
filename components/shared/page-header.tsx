"use client"

import { cn } from "@/lib/utils"

export interface PageHeaderProps {
  title: string
  description?: string
  className?: string
  children?: React.ReactNode
}

/**
 * En-tête de page réutilisable (titre + description optionnelle + slot pour actions).
 */
export function PageHeader({
  title,
  description,
  className,
  children,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <div>
        <h1
          className="text-2xl font-bold text-foreground"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </div>
  )
}

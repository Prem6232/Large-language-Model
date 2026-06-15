"use client"

import { ReactNode } from "react"
import { cn } from "@/lib/utils"

type Props = {
  icon: ReactNode
  label: string
  active?: boolean
}

export default function SidebarItem({ icon, label, active }: Props) {
  return (
    <div
      role="menuitem"
      tabIndex={0}
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-md text-sm",
        "transition-all duration-200 ease-in-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        active
          ? "bg-primary text-primary-foreground shadow-sm"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      )}
    >
      <span className="flex items-center justify-center">
        {icon}
      </span>

      <span className="truncate">{label}</span>
    </div>
  )
}
"use client"

import { AlertTriangle } from "lucide-react"

interface DisadvantagesCardProps {
  disadvantages: {
    title: string
    description: string
  }[]
}

export function DisadvantagesCard({ disadvantages }: DisadvantagesCardProps) {
  return (
    <div className="glass rounded-2xl border border-[#EF4444]/20 p-6 animate-fade-in-up" style={{ animationDelay: "0.35s", boxShadow: "0 0 20px rgba(239, 68, 68, 0.08), 0 0 60px rgba(239, 68, 68, 0.03)" }}>
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <AlertTriangle className="size-5 text-destructive" />
        Disadvantages / Risks
      </h3>

      <div className="flex flex-col gap-4">
        {disadvantages.map((item, i) => (
          <div key={i} className="flex gap-3">
            <div className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#EF4444]/10">
              <AlertTriangle className="size-3 text-destructive" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{item.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

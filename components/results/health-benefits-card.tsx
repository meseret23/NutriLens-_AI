"use client"

import { Heart } from "lucide-react"

interface HealthBenefitsCardProps {
  benefits: {
    title: string
    description: string
  }[]
}

export function HealthBenefitsCard({ benefits }: HealthBenefitsCardProps) {
  return (
    <div className="glass rounded-2xl border border-[#22C55E]/20 p-6 animate-fade-in-up" style={{ animationDelay: "0.3s", boxShadow: "0 0 20px rgba(34, 197, 94, 0.08), 0 0 60px rgba(34, 197, 94, 0.03)" }}>
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <Heart className="size-5 text-success" />
        Health Benefits
      </h3>

      <div className="flex flex-col gap-4">
        {benefits.map((benefit, i) => (
          <div key={i} className="flex gap-3">
            <div className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#22C55E]/10">
              <div className="size-2 rounded-full bg-success" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{benefit.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

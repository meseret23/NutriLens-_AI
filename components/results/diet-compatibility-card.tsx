"use client"

import { Badge } from "@/components/ui/badge"
import { Check, X } from "lucide-react"

interface DietCompatibilityCardProps {
  diets: {
    diet: string
    compatible: boolean
  }[]
}

export function DietCompatibilityCard({ diets }: DietCompatibilityCardProps) {
  return (
    <div className="glass rounded-2xl border border-[#1E3A8A]/30 p-6 glow-blue animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
      <h3 className="text-lg font-semibold text-foreground mb-4">Diet Compatibility</h3>

      <div className="flex flex-wrap gap-2">
        {diets.map((item, i) => (
          <Badge
            key={i}
            variant="secondary"
            className={`px-3 py-1.5 text-sm flex items-center gap-1.5 ${
              item.compatible
                ? "bg-primary/10 text-primary border border-primary/30"
                : "bg-secondary/30 text-muted-foreground border border-muted-foreground/10"
            }`}
          >
            {item.compatible ? (
              <Check className="size-3.5" />
            ) : (
              <X className="size-3.5" />
            )}
            {item.diet}
          </Badge>
        ))}
      </div>
    </div>
  )
}

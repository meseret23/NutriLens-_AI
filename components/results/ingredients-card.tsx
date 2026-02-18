"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, ChevronUp } from "lucide-react"

interface IngredientsCardProps {
  ingredients: string[]
}

export function IngredientsCard({ ingredients }: IngredientsCardProps) {
  const [expanded, setExpanded] = useState(false)
  const displayedIngredients = expanded ? ingredients : ingredients.slice(0, 6)

  return (
    <div className="glass rounded-2xl border border-[#1E3A8A]/30 p-6 glow-blue animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
      <h3 className="text-lg font-semibold text-foreground mb-4">Ingredients Breakdown</h3>

      <div className="flex flex-wrap gap-2">
        {displayedIngredients.map((ingredient, i) => (
          <Badge
            key={i}
            variant="secondary"
            className="bg-secondary/50 text-foreground border-[#1E3A8A]/20 px-3 py-1.5 text-sm"
          >
            {ingredient}
          </Badge>
        ))}
      </div>

      {ingredients.length > 6 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-4 flex items-center gap-1.5 text-sm text-primary transition-colors hover:text-primary/80"
        >
          {expanded ? (
            <>
              Show Less <ChevronUp className="size-4" />
            </>
          ) : (
            <>
              Show All ({ingredients.length}) <ChevronDown className="size-4" />
            </>
          )}
        </button>
      )}
    </div>
  )
}

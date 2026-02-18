"use client"

import type { NutritionResult } from "@/lib/nutrition-types"
import { Flame, Utensils, BarChart3, Copy, Check } from "lucide-react"
import { useState } from "react"

interface FoodOverviewCardProps {
  result: NutritionResult
}

export function FoodOverviewCard({ result }: FoodOverviewCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const text = `${result.foodName}\nCalories: ${result.estimatedCalories} kcal\nCuisine: ${result.cuisineType}\nConfidence: ${result.confidenceScore}%`
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="glass rounded-2xl border border-[#1E3A8A]/30 p-6 glow-blue animate-fade-in-up">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-bold text-foreground">{result.foodName}</h2>
          <p className="text-sm text-muted-foreground">{result.cuisineType}</p>
        </div>
        <button
          onClick={handleCopy}
          className="flex size-9 items-center justify-center rounded-lg bg-secondary/50 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Copy to clipboard"
        >
          {copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
        </button>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="flex flex-col items-center gap-2 rounded-xl bg-secondary/30 p-4">
          <Flame className="size-5 text-primary" />
          <span className="text-xl font-bold text-foreground">{result.estimatedCalories}</span>
          <span className="text-xs text-muted-foreground">Calories</span>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-xl bg-secondary/30 p-4">
          <Utensils className="size-5 text-primary" />
          <span className="text-xl font-bold text-foreground">{result.ingredients.length}</span>
          <span className="text-xs text-muted-foreground">Ingredients</span>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-xl bg-secondary/30 p-4">
          <BarChart3 className="size-5 text-primary" />
          <span className="text-xl font-bold text-foreground">{result.confidenceScore}%</span>
          <span className="text-xs text-muted-foreground">Confidence</span>
        </div>
      </div>

      {/* Confidence bar */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
          <span>AI Confidence</span>
          <span>{result.confidenceScore}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-secondary/50 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-[#60A5FA] transition-all duration-1000"
            style={{ width: `${result.confidenceScore}%` }}
          />
        </div>
      </div>
    </div>
  )
}

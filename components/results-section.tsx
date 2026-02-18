"use client"

import type { NutritionResult } from "@/lib/nutrition-types"
import { FoodOverviewCard } from "@/components/results/food-overview-card"
import { IngredientsCard } from "@/components/results/ingredients-card"
import { NutrientsCard } from "@/components/results/nutrients-card"
import { MacroBreakdownCard } from "@/components/results/macro-breakdown-card"
import { HealthBenefitsCard } from "@/components/results/health-benefits-card"
import { DisadvantagesCard } from "@/components/results/disadvantages-card"
import { DietCompatibilityCard } from "@/components/results/diet-compatibility-card"
import { Button } from "@/components/ui/button"
import { RotateCcw, Download } from "lucide-react"

interface ResultsSectionProps {
  result: NutritionResult
  onReset: () => void
}

export function ResultsSection({ result, onReset }: ResultsSectionProps) {
  const handleDownload = () => {
    const text = `NutriLens AI - Nutrition Report
================================
Food: ${result.foodName}
Cuisine: ${result.cuisineType}
Estimated Calories: ${result.estimatedCalories} kcal
AI Confidence: ${result.confidenceScore}%

MACROS
------
Protein: ${result.macros.protein}g
Carbs: ${result.macros.carbs}g
Fats: ${result.macros.fats}g

INGREDIENTS
-----------
${result.ingredients.map((i) => `- ${i}`).join("\n")}

NUTRIENTS
---------
${result.nutrients.map((n) => `${n.label}: ${n.value} ${n.unit}`).join("\n")}

HEALTH BENEFITS
---------------
${result.healthBenefits.map((b) => `- ${b.title}: ${b.description}`).join("\n")}

DISADVANTAGES / RISKS
---------------------
${result.disadvantages.map((d) => `- ${d.title}: ${d.description}`).join("\n")}

DIET COMPATIBILITY
------------------
${result.dietCompatibility.map((d) => `${d.diet}: ${d.compatible ? "Compatible" : "Not Compatible"}`).join("\n")}
`
    const blob = new Blob([text], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `nutrilens-${result.foodName.toLowerCase().replace(/\s+/g, "-")}.txt`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-foreground">Analysis Results</h2>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownload}
            className="border-primary/30 text-primary hover:bg-primary/10 hover:text-primary"
          >
            <Download className="size-4" />
            Download Report
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onReset}
            className="border-primary/30 text-primary hover:bg-primary/10 hover:text-primary"
          >
            <RotateCcw className="size-4" />
            Analyze Another
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <FoodOverviewCard result={result} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <IngredientsCard ingredients={result.ingredients} />
          <MacroBreakdownCard macros={result.macros} />
        </div>

        <NutrientsCard nutrients={result.nutrients} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <HealthBenefitsCard benefits={result.healthBenefits} />
          <DisadvantagesCard disadvantages={result.disadvantages} />
        </div>

        <DietCompatibilityCard diets={result.dietCompatibility} />
      </div>
    </section>
  )
}

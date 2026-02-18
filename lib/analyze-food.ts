import type { AnalyzeApiResponse, GeminiAnalysis } from "@/lib/gemini-types"
import type { NutritionResult } from "@/lib/nutrition-types"
import { fileToBase64 } from "@/lib/file-to-base64"

function parseNumericValue(raw: string): number {
  const numeric = Number.parseFloat(raw.replace(/[^0-9.]/g, ""))
  return Number.isFinite(numeric) ? numeric : 0
}

function splitToTitleAndDescription(items: string[]): { title: string; description: string }[] {
  return items.map((item) => {
    const [first, ...rest] = item.split(":")
    if (!rest.length) {
      return { title: first.trim() || "Insight", description: item.trim() || "Not provided." }
    }

    return {
      title: first.trim() || "Insight",
      description: rest.join(":").trim() || "Not provided.",
    }
  })
}

function mapGeminiToNutritionResult(result: GeminiAnalysis): NutritionResult {
  const calories = parseNumericValue(result.estimated_calories)
  const protein = parseNumericValue(result.macros.protein)
  const carbs = parseNumericValue(result.macros.carbohydrates)
  const fats = parseNumericValue(result.macros.fat)
  const fiber = parseNumericValue(result.macros.fiber)
  const sugar = parseNumericValue(result.macros.sugar)
  const confidenceScore = Math.max(0, Math.min(100, parseNumericValue(result.confidence_score)))

  return {
    foodName: result.food_name || "Unknown Food",
    estimatedCalories: Math.round(calories),
    cuisineType: "AI Nutrition Analysis",
    confidenceScore: Math.round(confidenceScore),
    ingredients: result.ingredients,
    nutrients: [
      { label: "Calories", value: calories, unit: "kcal", max: 2000 },
      { label: "Protein", value: protein, unit: "g", max: 50 },
      { label: "Carbs", value: carbs, unit: "g", max: 300 },
      { label: "Fats", value: fats, unit: "g", max: 65 },
      { label: "Fiber", value: fiber, unit: "g", max: 30 },
      { label: "Sugar", value: sugar, unit: "g", max: 50 },
    ],
    healthBenefits: splitToTitleAndDescription(result.health_benefits),
    disadvantages: splitToTitleAndDescription(result.disadvantages),
    dietCompatibility: [
      { diet: "Vegan", compatible: result.diet_compatibility.vegan },
      { diet: "Vegetarian", compatible: result.diet_compatibility.vegetarian },
      { diet: "Keto", compatible: result.diet_compatibility.keto },
      { diet: "Paleo", compatible: result.diet_compatibility.paleo },
      { diet: "Gluten-Free", compatible: result.diet_compatibility.gluten_free },
      { diet: "Dairy-Free", compatible: result.diet_compatibility.dairy_free },
    ],
    macros: {
      protein,
      carbs,
      fats,
    },
  }
}

export async function analyzeFood(input: {
  text?: string
  imageFile?: File | null
}): Promise<NutritionResult> {
  const payload: { text?: string; image?: string; mimeType?: string } = {}

  if (input.text?.trim()) {
    payload.text = input.text.trim()
  }

  if (input.imageFile) {
    payload.image = await fileToBase64(input.imageFile)
    payload.mimeType = input.imageFile.type || "image/jpeg"
  }

  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  const json = (await response.json()) as AnalyzeApiResponse

  if (!response.ok || !json.success) {
    const message = "error" in json ? json.error : "Analysis failed."
    throw new Error(message)
  }

  return mapGeminiToNutritionResult(json.data)
}

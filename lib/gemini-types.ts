import { z } from "zod"

export const geminiAnalysisSchema = z.object({
  food_name: z.string(),
  description: z.string(),
  estimated_calories: z.string(),
  macros: z.object({
    protein: z.string(),
    carbohydrates: z.string(),
    fat: z.string(),
    fiber: z.string(),
    sugar: z.string(),
  }),
  micronutrients: z.array(z.string()),
  ingredients: z.array(z.string()),
  health_benefits: z.array(z.string()),
  disadvantages: z.array(z.string()),
  diet_compatibility: z.object({
    vegan: z.boolean(),
    vegetarian: z.boolean(),
    keto: z.boolean(),
    paleo: z.boolean(),
    gluten_free: z.boolean(),
    dairy_free: z.boolean(),
  }),
  confidence_score: z.string(),
})

export type GeminiAnalysis = z.infer<typeof geminiAnalysisSchema>

export interface AnalyzeApiSuccessResponse {
  success: true
  data: GeminiAnalysis
}

export interface AnalyzeApiErrorResponse {
  success: false
  error: string
}

export type AnalyzeApiResponse = AnalyzeApiSuccessResponse | AnalyzeApiErrorResponse

export interface NutritionResult {
  foodName: string
  estimatedCalories: number
  cuisineType: string
  confidenceScore: number
  ingredients: string[]
  nutrients: {
    label: string
    value: number
    unit: string
    max: number
  }[]
  healthBenefits: {
    title: string
    description: string
  }[]
  disadvantages: {
    title: string
    description: string
  }[]
  dietCompatibility: {
    diet: string
    compatible: boolean
  }[]
  macros: {
    protein: number
    carbs: number
    fats: number
  }
}

export function generateMockResult(foodName: string): NutritionResult {
  return {
    foodName: foodName || "Grilled Salmon with Rice and Vegetables",
    estimatedCalories: 520,
    cuisineType: "International / Healthy",
    confidenceScore: 92,
    ingredients: [
      "Salmon fillet",
      "White rice",
      "Broccoli",
      "Carrots",
      "Olive oil",
      "Lemon juice",
      "Garlic",
      "Sea salt",
      "Black pepper",
      "Dill",
    ],
    nutrients: [
      { label: "Calories", value: 520, unit: "kcal", max: 2000 },
      { label: "Protein", value: 38, unit: "g", max: 50 },
      { label: "Carbs", value: 45, unit: "g", max: 300 },
      { label: "Fats", value: 18, unit: "g", max: 65 },
      { label: "Fiber", value: 6, unit: "g", max: 30 },
      { label: "Sugar", value: 4, unit: "g", max: 50 },
      { label: "Sodium", value: 380, unit: "mg", max: 2300 },
      { label: "Vitamin D", value: 15, unit: "mcg", max: 20 },
    ],
    healthBenefits: [
      {
        title: "Rich in Omega-3 Fatty Acids",
        description:
          "Salmon is one of the best sources of EPA and DHA, supporting heart and brain health.",
      },
      {
        title: "High-Quality Protein",
        description:
          "Contains complete protein with all essential amino acids for muscle repair.",
      },
      {
        title: "Anti-Inflammatory Properties",
        description:
          "The combination of omega-3s and antioxidants helps reduce inflammation.",
      },
      {
        title: "Supports Bone Health",
        description:
          "High in vitamin D and calcium, which are essential for strong bones.",
      },
    ],
    disadvantages: [
      {
        title: "Mercury Content",
        description:
          "Salmon may contain trace amounts of mercury. Limit consumption to 2-3 servings per week.",
      },
      {
        title: "Sodium Levels",
        description:
          "Seasoning adds sodium which may be a concern for those with hypertension.",
      },
      {
        title: "Refined Carbs from White Rice",
        description:
          "White rice has a higher glycemic index. Consider brown rice as an alternative.",
      },
    ],
    dietCompatibility: [
      { diet: "Vegan", compatible: false },
      { diet: "Vegetarian", compatible: false },
      { diet: "Keto", compatible: false },
      { diet: "Paleo", compatible: true },
      { diet: "Gluten-Free", compatible: true },
      { diet: "Dairy-Free", compatible: true },
    ],
    macros: {
      protein: 38,
      carbs: 45,
      fats: 18,
    },
  }
}

"use client"

interface NutrientItem {
  label: string
  value: number
  unit: string
  max: number
}

interface NutrientsCardProps {
  nutrients: NutrientItem[]
}

export function NutrientsCard({ nutrients }: NutrientsCardProps) {
  return (
    <div className="glass rounded-2xl border border-[#1E3A8A]/30 p-6 glow-blue animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
      <h3 className="text-lg font-semibold text-foreground mb-4">Nutritional Breakdown</h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {nutrients.map((nutrient, i) => {
          const percentage = Math.min((nutrient.value / nutrient.max) * 100, 100)

          return (
            <div key={i} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{nutrient.label}</span>
                <span className="font-medium text-foreground">
                  {nutrient.value} {nutrient.unit}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-secondary/50 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-[#60A5FA] transition-all duration-1000"
                  style={{
                    width: `${percentage}%`,
                    transitionDelay: `${i * 100}ms`,
                  }}
                />
              </div>
              <span className="text-xs text-muted-foreground/60">
                {Math.round(percentage)}% of daily value
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

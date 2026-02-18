"use client"

interface MacroBreakdownCardProps {
  macros: {
    protein: number
    carbs: number
    fats: number
  }
}

export function MacroBreakdownCard({ macros }: MacroBreakdownCardProps) {
  const total = macros.protein + macros.carbs + macros.fats
  const proteinPct = Math.round((macros.protein / total) * 100)
  const carbsPct = Math.round((macros.carbs / total) * 100)
  const fatsPct = 100 - proteinPct - carbsPct

  return (
    <div className="glass rounded-2xl border border-[#1E3A8A]/30 p-6 glow-blue animate-fade-in-up" style={{ animationDelay: "0.25s" }}>
      <h3 className="text-lg font-semibold text-foreground mb-4">Macro Breakdown</h3>

      {/* Visual bar */}
      <div className="flex h-4 w-full overflow-hidden rounded-full">
        <div
          className="bg-primary transition-all duration-1000"
          style={{ width: `${proteinPct}%` }}
        />
        <div
          className="bg-[#60A5FA] transition-all duration-1000"
          style={{ width: `${carbsPct}%` }}
        />
        <div
          className="bg-[#93C5FD] transition-all duration-1000"
          style={{ width: `${fatsPct}%` }}
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-2">
            <div className="size-3 rounded-full bg-primary" />
            <span className="text-sm text-muted-foreground">Protein</span>
          </div>
          <span className="text-lg font-bold text-foreground">{macros.protein}g</span>
          <span className="text-xs text-muted-foreground">{proteinPct}%</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-2">
            <div className="size-3 rounded-full bg-[#60A5FA]" />
            <span className="text-sm text-muted-foreground">Carbs</span>
          </div>
          <span className="text-lg font-bold text-foreground">{macros.carbs}g</span>
          <span className="text-xs text-muted-foreground">{carbsPct}%</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-2">
            <div className="size-3 rounded-full bg-[#93C5FD]" />
            <span className="text-sm text-muted-foreground">Fats</span>
          </div>
          <span className="text-lg font-bold text-foreground">{macros.fats}g</span>
          <span className="text-xs text-muted-foreground">{fatsPct}%</span>
        </div>
      </div>
    </div>
  )
}

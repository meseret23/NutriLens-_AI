"use client"

export function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center px-4 pt-32 pb-12 text-center sm:pt-40 sm:pb-16">
      <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl text-balance">
        <span className="text-gradient-blue">
          Discover What Your Food
        </span>
        <br />
        <span className="text-foreground">
          Really Contains
        </span>
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg text-pretty">
        Upload a meal or type a food name. Get instant AI-powered nutrition intelligence
        with detailed ingredient, nutrient, and health breakdowns.
      </p>
      <div className="mt-8 flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-full border border-primary/20 bg-secondary/50 px-4 py-2">
          <div className="size-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs font-medium text-muted-foreground">AI Active</span>
        </div>
      </div>
    </section>
  )
}

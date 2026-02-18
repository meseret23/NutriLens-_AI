"use client"

export function Footer() {
  return (
    <footer className="relative mt-16 border-t border-primary/10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="size-2 rounded-full bg-primary animate-pulse-glow" />
            <span className="text-sm font-semibold text-gradient-blue">NutriLens AI</span>
          </div>

          <p className="text-xs text-muted-foreground">
            Powered by Gemini AI
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

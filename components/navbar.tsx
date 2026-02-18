"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-[#1E3A8A]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative flex items-center gap-2">
              <div className="size-2.5 rounded-full bg-primary animate-pulse-glow" />
              <span className="text-xl font-bold tracking-tight text-gradient-blue">
                NutriLens AI
              </span>
            </div>
          </div>

          <div className="hidden items-center gap-6 md:flex">
            <a
              href="#how-it-works"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              How it Works
            </a>
            <a
              href="#about"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              About
            </a>
            <Button
              variant="outline"
              size="sm"
              className="border-primary/40 text-primary hover:bg-primary/10 hover:text-primary"
            >
              Login
            </Button>
          </div>

          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#1E3A8A]/20 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              <a
                href="#how-it-works"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground px-2 py-1"
              >
                How it Works
              </a>
              <a
                href="#about"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground px-2 py-1"
              >
                About
              </a>
              <Button
                variant="outline"
                size="sm"
                className="border-primary/40 text-primary hover:bg-primary/10 hover:text-primary w-fit"
              >
                Login
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

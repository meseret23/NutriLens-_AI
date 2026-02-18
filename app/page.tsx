"use client"

import { useCallback, useRef, useState } from "react"
import { Navbar } from "@/components/navbar"
import { AnimatedBackground } from "@/components/animated-background"
import { HeroSection } from "@/components/hero-section"
import { InputSection } from "@/components/input-section"
import { LoadingState } from "@/components/loading-state"
import { ResultsSection } from "@/components/results-section"
import { Footer } from "@/components/footer"
import type { NutritionResult } from "@/lib/nutrition-types"
import { analyzeFood } from "@/lib/analyze-food"

export default function Home() {
  const [foodText, setFoodText] = useState("")
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<NutritionResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const resultsRef = useRef<HTMLDivElement>(null)

  const handleImageChange = useCallback(
    (file: File | null, preview: string | null) => {
      setImageFile(file)
      setImagePreview(preview)
    },
    [],
  )

  const handleAnalyze = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      setResult(null)

      const analyzed = await analyzeFood({
        text: foodText,
        imageFile,
      })

      setResult(analyzed)

      // Smooth scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
      }, 100)
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Unable to analyze this request right now."
      setError(message)
    } finally {
      setIsLoading(false)
    }
  }, [foodText, imageFile])

  const handleReset = useCallback(() => {
    setFoodText("")
    setImageFile(null)
    setImagePreview(null)
    setResult(null)
    setError(null)
    setIsLoading(false)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <AnimatedBackground />
      <Navbar />

      <div className="relative z-10">
        <HeroSection />

        <InputSection
          foodText={foodText}
          onFoodTextChange={setFoodText}
          imageFile={imageFile}
          imagePreview={imagePreview}
          onImageChange={handleImageChange}
          onAnalyze={handleAnalyze}
          isLoading={isLoading}
        />

        {isLoading && (
          <div className="mt-8">
            <LoadingState />
          </div>
        )}

        {error && !isLoading && (
          <section className="mx-auto w-full max-w-2xl px-4 pt-6">
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          </section>
        )}

        {result && !isLoading && (
          <div ref={resultsRef} className="mt-8">
            <ResultsSection result={result} onReset={handleReset} />
          </div>
        )}

        {!result && !isLoading && (
          <section className="mx-auto max-w-2xl px-4 py-16 text-center">
            <div className="flex flex-col items-center gap-3">
              <div className="flex size-16 items-center justify-center rounded-2xl bg-secondary/30 border border-[#1E3A8A]/20">
                <svg
                  className="size-8 text-muted-foreground/40"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"
                  />
                </svg>
              </div>
              <p className="text-sm text-muted-foreground">
                Upload a food image or enter a food name to get started
              </p>
            </div>
          </section>
        )}

        <Footer />
      </div>
    </main>
  )
}

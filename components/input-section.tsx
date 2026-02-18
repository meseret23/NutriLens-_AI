"use client"

import { ImageUpload } from "@/components/image-upload"
import { Button } from "@/components/ui/button"
import { Loader2, Sparkles } from "lucide-react"

interface InputSectionProps {
  foodText: string
  onFoodTextChange: (text: string) => void
  imageFile: File | null
  imagePreview: string | null
  onImageChange: (file: File | null, preview: string | null) => void
  onAnalyze: () => void
  isLoading: boolean
}

export function InputSection({
  foodText,
  onFoodTextChange,
  imageFile,
  imagePreview,
  onImageChange,
  onAnalyze,
  isLoading,
}: InputSectionProps) {
  const canAnalyze = (foodText.trim().length > 0 || imageFile !== null) && !isLoading

  return (
    <section className="relative mx-auto w-full max-w-2xl px-4">
      <div className="glass rounded-3xl border border-[#1E3A8A]/30 p-6 shadow-xl glow-blue sm:p-8">
        <div className="flex flex-col gap-6">
          <ImageUpload
            imageFile={imageFile}
            imagePreview={imagePreview}
            onImageChange={onImageChange}
          />

          <div className="flex flex-col gap-2">
            <label
              htmlFor="food-input"
              className="text-sm font-medium text-foreground"
            >
              What are you eating?
            </label>
            <input
              id="food-input"
              type="text"
              value={foodText}
              onChange={(e) => onFoodTextChange(e.target.value)}
              placeholder="e.g., Grilled salmon with rice and vegetables"
              className="w-full rounded-xl border border-[#1E3A8A]/20 bg-secondary/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          <Button
            onClick={onAnalyze}
            disabled={!canAnalyze}
            className="relative h-12 w-full rounded-xl bg-gradient-to-r from-primary to-[#60A5FA] text-base font-semibold text-primary-foreground transition-all hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:scale-[1.02] disabled:opacity-40 disabled:hover:scale-100 disabled:hover:shadow-none"
          >
            {isLoading ? (
              <>
                <Loader2 className="size-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="size-5" />
                Analyze Food
              </>
            )}
          </Button>
        </div>
      </div>
    </section>
  )
}

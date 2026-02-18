"use client"

import { useEffect, useState } from "react"

const loadingMessages = [
  "Analyzing ingredients...",
  "Estimating nutrients...",
  "Evaluating health impact...",
  "Checking dietary compatibility...",
  "Calculating macros...",
]

export function LoadingState() {
  const [messageIndex, setMessageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % loadingMessages.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="mx-auto w-full max-w-2xl px-4 py-8">
      <div className="glass rounded-3xl border border-primary/30 p-8 glow-blue-intense animate-fade-in-up">
        <div className="flex flex-col items-center gap-6">
          {/* Spinner */}
          <div className="relative">
            <div className="size-16 rounded-full border-4 border-primary/20" />
            <div className="absolute inset-0 size-16 rounded-full border-4 border-transparent border-t-primary animate-spin-slow" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="size-3 rounded-full bg-primary animate-pulse-glow" />
            </div>
          </div>

          {/* Messages */}
          <div className="flex flex-col items-center gap-2">
            <p className="text-lg font-semibold text-foreground">
              AI is thinking...
            </p>
            <p
              key={messageIndex}
              className="text-sm text-muted-foreground animate-fade-in-up"
            >
              {loadingMessages[messageIndex]}
            </p>
          </div>

          {/* Progress dots */}
          <div className="flex items-center gap-2">
            {loadingMessages.map((_, i) => (
              <div
                key={i}
                className={`size-2 rounded-full transition-all duration-500 ${
                  i <= messageIndex ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

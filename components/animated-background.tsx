"use client"

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -top-40 -left-40 size-80 rounded-full bg-primary/10 blur-[100px] animate-float"
      />
      <div
        className="absolute top-1/3 -right-20 size-96 rounded-full bg-[#1E3A8A]/20 blur-[120px] animate-float-delayed"
      />
      <div
        className="absolute -bottom-20 left-1/3 size-72 rounded-full bg-primary/8 blur-[100px] animate-float-slow"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] rounded-full bg-[#1E3A8A]/5 blur-[150px]"
      />
    </div>
  )
}

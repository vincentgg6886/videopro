"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const STEPS = [
  { key: "product", label: "Product" },
  { key: "settings", label: "Settings" },
  { key: "character", label: "Character" },
  { key: "branding", label: "Branding" },
  { key: "confirm", label: "Confirm" },
]

export function WizardStepper({ currentStep }: { currentStep: string }) {
  const currentIndex = STEPS.findIndex((s) => s.key === currentStep)

  return (
    <div className="mb-8 flex items-center justify-center gap-0">
      {STEPS.map((step, index) => {
        const isCompleted = index < currentIndex
        const isActive = index === currentIndex
        const isUpcoming = index > currentIndex

        return (
          <div key={step.key} className="flex items-center">
            {/* Step circle + label */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors",
                  isCompleted &&
                    "border-emerald-500 bg-emerald-500 text-white",
                  isActive &&
                    "border-primary bg-primary text-primary-foreground",
                  isUpcoming && "border-zinc-700 bg-transparent text-zinc-500"
                )}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <span
                className={cn(
                  "mt-1.5 text-xs font-medium",
                  isCompleted && "text-emerald-500",
                  isActive && "text-primary",
                  isUpcoming && "text-zinc-500"
                )}
              >
                {step.label}
              </span>
            </div>

            {/* Connector line */}
            {index < STEPS.length - 1 && (
              <div
                className={cn(
                  "mx-2 mb-5 h-0.5 w-16",
                  index < currentIndex ? "bg-emerald-500" : "bg-zinc-700"
                )}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

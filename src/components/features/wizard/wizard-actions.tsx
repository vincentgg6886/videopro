"use client"

import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface WizardActionsProps {
  backHref?: string
  backLabel?: string
  nextHref: string
  nextLabel: string
  nextDisabled?: boolean
}

export function WizardActions({
  backHref,
  backLabel = "Back",
  nextHref,
  nextLabel,
  nextDisabled = false,
}: WizardActionsProps) {
  return (
    <div className="sticky bottom-0 mt-8 flex items-center justify-between border-t border-border bg-background px-0 py-4">
      {backHref ? (
        <Button variant="ghost" asChild>
          <Link href={backHref}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            {backLabel}
          </Link>
        </Button>
      ) : (
        <div />
      )}
      <Button
        asChild={!nextDisabled}
        disabled={nextDisabled}
        className="bg-primary hover:bg-primary/90"
      >
        {nextDisabled ? (
          <span>
            {nextLabel}
            <ArrowRight className="ml-2 h-4 w-4" />
          </span>
        ) : (
          <Link href={nextHref}>
            {nextLabel}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        )}
      </Button>
    </div>
  )
}

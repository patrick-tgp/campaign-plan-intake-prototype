'use client'

// Shared back/continue footer for intake steps. Back is rendered as an outline
// button on the left; submit (primary) on the right. On step 1 we hide the
// Back slot but keep the right-aligned submit by spacing.

import { ArrowLeft } from 'lucide-react'
import { Button, ButtonLink } from '@/components/ui/Button'

export function StepFooter({
  backHref,
  submitLabel,
  submitLoading,
  helperText,
}: {
  backHref?: string
  submitLabel: string
  submitLoading?: boolean
  helperText?: string
}) {
  return (
    <div className="pt-4 flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        {backHref ? (
          <ButtonLink href={backHref} variant="outline" size="lg">
            <ArrowLeft size={16} className="mr-2" />
            Back
          </ButtonLink>
        ) : (
          // Spacer to keep Continue right-aligned even when Back is hidden
          <div aria-hidden />
        )}
        <Button type="submit" size="lg" loading={submitLoading}>
          {submitLabel}
        </Button>
      </div>
      {helperText && (
        <p className="text-xs text-gray-500 font-opensans text-center">
          {helperText}
        </p>
      )}
    </div>
  )
}

// Mirrors gp-webapp/app/onboarding/[slug]/[step]/components/OnboardingPage.tsx
// composition: WizardChrome (Paper card on indigo-100 + Stepper above) +
// max-w-screen-sm content column.
import type { ReactNode } from 'react'
import { WizardChrome } from '@/components/chrome/WizardChrome'

export const TOTAL_INTAKE_STEPS = 6

export function IntakeShell({
  step,
  children,
}: {
  step: number
  children: ReactNode
}) {
  return (
    <WizardChrome step={step} totalSteps={TOTAL_INTAKE_STEPS}>
      <div className="max-w-screen-sm mx-auto px-2 xl:p-0">{children}</div>
    </WizardChrome>
  )
}

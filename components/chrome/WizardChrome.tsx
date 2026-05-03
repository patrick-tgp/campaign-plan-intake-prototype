// Mirrors gp-webapp/app/onboarding/shared/OnboardingLayout.tsx +
// gp-webapp/app/shared/cards/CardPageWrapper.tsx (Paper card centered on
// indigo-100 background) + Stepper above.
import type { ReactNode } from 'react'
import { Stepper } from './Stepper'

export function WizardChrome({
  children,
  step,
  totalSteps,
}: {
  children: ReactNode
  step: number
  totalSteps: number
}) {
  return (
    <div className="bg-indigo-100 min-h-screen">
      <Stepper step={step} totalSteps={totalSteps} />
      <div className="flex items-center justify-center px-4">
        <div className="grid mt-6 mb-32 max-w-2xl w-full lg:w-[85vw]">
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-4 md:p-6 lg:p-8">{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

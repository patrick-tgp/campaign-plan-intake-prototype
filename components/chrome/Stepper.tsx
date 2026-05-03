// Mirrors gp-webapp/app/onboarding/shared/Stepper.tsx — dot+line progress.
import { Fragment } from 'react'
import Link from 'next/link'

export function Stepper({
  step,
  totalSteps,
  hrefForStep,
}: {
  step: number
  totalSteps: number
  hrefForStep?: (i: number) => string
}) {
  return (
    <div className="flex items-center justify-center py-6 md:py-8">
      {Array.from({ length: totalSteps }, (_, i) => {
        const stepNum = i + 1
        const href = step > stepNum && hrefForStep ? hrefForStep(stepNum) : '#'
        return (
          <Fragment key={i}>
            <Link href={href} className="no-underline">
              <div
                className={`h-[18px] w-[18px] flex items-center justify-center rounded-full ${
                  step === stepNum ? 'border border-purple-400' : ''
                }`}
              >
                <div
                  className={`h-3 w-3 rounded-full ${
                    step > stepNum ? 'bg-black' : ''
                  } ${step === stepNum ? 'bg-purple-400' : ''} ${
                    step < stepNum ? 'bg-indigo-50' : ''
                  }`}
                />
              </div>
            </Link>
            {i < totalSteps - 1 && (
              <div className="h-[2px] bg-indigo-50 w-8 lg:w-[72px] mx-2" />
            )}
          </Fragment>
        )
      })}
    </div>
  )
}

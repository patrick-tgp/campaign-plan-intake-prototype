'use client'

// Step 5 — Introduction status (have you introduced yourself yet, yes/no).
// PRD §User Stories § Seed Campaign State — "Set introduction status".
// Yes/no radio cards. Set once at intake; not re-asked on weekly check-ins.

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { StepFooter } from './StepFooter'
import { initialIntake } from '@/lib/fixtures'

export function Step5Intro() {
  const router = useRouter()
  const [introduced, setIntroduced] = useState<boolean>(
    initialIntake.hasIntroducedSelf,
  )
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => router.push('/intake/6'), 250)
  }

  const options: Array<{ value: boolean; title: string; body: string }> = [
    {
      value: false,
      title: "Not yet — most voters haven't met me",
      body: 'The plan will front-load intro touches in week 1: an intro text campaign and intro-framed door-knock and phone-bank scripts.',
    },
    {
      value: true,
      title: 'Yes — I\'ve already introduced myself broadly',
      body: 'The plan skips the intro front-loading and runs the standard cadence from week 1.',
    },
  ]

  return (
    <form onSubmit={handleSubmit}>
      <h1 className="py-10 text-center text-3xl font-semibold font-opensans">
        Have you introduced yourself to voters yet?
      </h1>

      <div className="px-2 md:px-6 pb-10 space-y-6">
        <p className="text-base font-opensans text-gray-700">
          If voters in your district mostly don't know who you are yet, we'll
          start the plan with introductions before any persuasion or GOTV.
        </p>

        <div className="rounded-md bg-secondary-background border border-secondary-light p-4 text-sm font-opensans">
          <p className="font-medium text-gray-900 mb-2">
            How this shapes your plan
          </p>
          <p className="text-gray-700 mb-3">
            Your answer changes how week 1 of your plan opens:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-700">
            <li>
              <strong>If voters don't know you yet</strong> — week 1 starts
              with intro-framed touches: an introductory text campaign (when
              budget allows), and door-knock and phone-bank scripts written as
              first introductions instead of asks.
            </li>
            <li>
              <strong>If you've already introduced yourself</strong> — the
              plan skips intro front-loading and runs the standard cadence
              from week 1.
            </li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">
            Set once at intake. We don't re-ask this on weekly check-ins.
          </p>
        </div>

        <div className="space-y-3">
          {options.map((opt) => {
            const active = introduced === opt.value
            return (
              <label
                key={String(opt.value)}
                className={
                  'block cursor-pointer rounded-md border p-4 transition-colors ' +
                  (active
                    ? 'border-primary bg-primary-background'
                    : 'border-gray-300 bg-white hover:bg-gray-50')
                }
              >
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="introduced"
                    checked={active}
                    onChange={() => setIntroduced(opt.value)}
                    className="mt-1 size-4 accent-primary"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 font-opensans">
                      {opt.title}
                    </div>
                    <div className="text-sm text-gray-600 font-opensans mt-1">
                      {opt.body}
                    </div>
                  </div>
                </div>
              </label>
            )
          })}
        </div>

        <StepFooter
          backHref="/intake/4"
          submitLabel="Continue"
          submitLoading={loading}
        />
      </div>
    </form>
  )
}

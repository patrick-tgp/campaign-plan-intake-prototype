'use client'

// Step 1 of the post-onboarding intake wizard.
// PRD §User Stories § Seed Campaign State — "Submit available budget".
// Patterned after gp-webapp/app/onboarding/[slug]/[step]/components/PledgeStep.tsx
// (H1 heading + body copy + form input + centered submit button).

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { DollarSign } from 'lucide-react'
import { StepFooter } from './StepFooter'
import { initialIntake } from '@/lib/fixtures'

export function Step1Budget() {
  const router = useRouter()
  const [budget, setBudget] = useState<string>(
    String(initialIntake.availableBudget),
  )
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Throwaway prototype: don't persist; just navigate.
    setTimeout(() => router.push('/intake/2'), 250)
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1 className="py-10 text-center text-3xl font-semibold font-opensans">
        How much money does your campaign have right now?
      </h1>

      <div className="px-2 md:px-6 pb-10 space-y-6">
        <p className="text-base font-opensans text-gray-700">
          Enter the cash your campaign has available today, not what's pledged
          or projected. Your plan starts from this number and adjusts as it
          changes.
        </p>

        <div>
          <label
            htmlFor="budget"
            className="block text-sm font-medium font-opensans text-gray-700 mb-2"
          >
            Available campaign budget
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <DollarSign size={18} className="text-gray-400" />
            </div>
            <input
              id="budget"
              type="number"
              min={0}
              step={1}
              required
              inputMode="numeric"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="0"
              className="w-full h-12 rounded-md border border-gray-300 bg-white pl-9 pr-3 text-base font-opensans focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
          </div>
        </div>

        <div className="rounded-md bg-secondary-background border border-secondary-light p-4 text-sm font-opensans">
          <p className="font-medium text-gray-900 mb-2">
            How this shapes your plan
          </p>
          <p className="text-gray-700 mb-3">
            On your dashboard, this number directly determines three things
            you'll see:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-700">
            <li>
              <strong>Your total fundraising goal</strong> — the gap between
              what you have now and what it would cost to reach every voter
              with a cell phone eight times by text.
            </li>
            <li>
              <strong>Your weekly fundraising target</strong> — that goal
              paced over the weeks remaining until election day.
            </li>
            <li>
              <strong>Your channel mix</strong> — whether the plan leans on
              door-knocking, paid outreach (texts and robocalls), or a balance
              of both.
            </li>
          </ul>
        </div>

        <StepFooter submitLabel="Continue" submitLoading={loading} />
      </div>
    </form>
  )
}

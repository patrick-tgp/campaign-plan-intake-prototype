'use client'

// Step 6 — Intake confirmation / review.
// PRD §User Stories § Seed Campaign State — "Confirm intake captured".
// Shows a summary of everything captured (from fixtures), then a single CTA
// that triggers plan generation (navigates to /generating).

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { StepFooter } from './StepFooter'
import { initialIntake, type WeeklyHours } from '@/lib/fixtures'

const DAY_LABELS: Array<{ key: keyof WeeklyHours; label: string }> = [
  { key: 'mon', label: 'Mon' },
  { key: 'tue', label: 'Tue' },
  { key: 'wed', label: 'Wed' },
  { key: 'thu', label: 'Thu' },
  { key: 'fri', label: 'Fri' },
  { key: 'sat', label: 'Sat' },
  { key: 'sun', label: 'Sun' },
]

const totalHours = (h: WeeklyHours) =>
  Object.values(h).reduce((a, b) => a + b, 0)

const formatChannel = (
  c: 'door-knock' | 'phone-bank' | 'both',
): string =>
  c === 'door-knock' ? 'Door-knock only' : c === 'phone-bank' ? 'Phone-bank only' : 'Both channels'

export function Step6Confirm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => router.push('/generating'), 300)
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1 className="py-10 text-center text-3xl font-semibold font-opensans">
        Here's what we'll plan against
      </h1>

      <div className="px-2 md:px-6 pb-10 space-y-6">
        <p className="text-base font-opensans text-gray-700 text-center">
          This is your campaign's starting state. We'll check in on each piece
          every week — anything that's changed will reshape your plan.
        </p>

        {/* Budget */}
        <div className="rounded-md border border-gray-200 bg-white p-4">
          <div className="text-xs font-opensans text-gray-500 uppercase tracking-wide mb-1">
            Available budget
          </div>
          <div className="text-2xl font-semibold text-primary font-opensans">
            ${initialIntake.availableBudget.toLocaleString()}
          </div>
        </div>

        {/* Candidate hours */}
        <div className="rounded-md border border-gray-200 bg-white p-4">
          <div className="text-xs font-opensans text-gray-500 uppercase tracking-wide mb-2">
            Your hours per week
          </div>
          <div className="grid grid-cols-7 gap-2 mb-2">
            {DAY_LABELS.map((d) => (
              <div key={d.key} className="text-center">
                <div className="text-[10px] text-gray-500 uppercase font-opensans">
                  {d.label}
                </div>
                <div className="text-sm font-semibold font-opensans">
                  {initialIntake.candidateHours[d.key]}
                </div>
              </div>
            ))}
          </div>
          <div className="text-xs text-gray-600 font-opensans">
            {totalHours(initialIntake.candidateHours)} hours/week total
          </div>
        </div>

        {/* Volunteers */}
        <div className="rounded-md border border-gray-200 bg-white p-4">
          <div className="text-xs font-opensans text-gray-500 uppercase tracking-wide mb-2">
            Volunteer roster
          </div>
          {initialIntake.volunteers.length === 0 ? (
            <div className="text-sm text-gray-500 font-opensans">
              No volunteers yet.
            </div>
          ) : (
            <ul className="space-y-2 list-none p-0 m-0">
              {initialIntake.volunteers.map((v) => (
                <li
                  key={v.id}
                  className="flex items-center justify-between text-sm font-opensans py-1"
                >
                  <div>
                    <div className="font-medium text-gray-900">{v.name}</div>
                    <div className="text-xs text-gray-500">
                      {formatChannel(v.channel)} · {totalHours(v.hoursPerDay)}{' '}
                      hrs/wk
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Voters reached + intro status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-md border border-gray-200 bg-white p-4">
            <div className="text-xs font-opensans text-gray-500 uppercase tracking-wide mb-1">
              Voters reached so far
            </div>
            <div className="text-xl font-semibold font-opensans">
              {initialIntake.votersContactedToDate.toLocaleString()}
            </div>
          </div>
          <div className="rounded-md border border-gray-200 bg-white p-4">
            <div className="text-xs font-opensans text-gray-500 uppercase tracking-wide mb-1">
              Introduced yourself?
            </div>
            <div className="text-xl font-semibold font-opensans">
              {initialIntake.hasIntroducedSelf ? 'Yes' : 'Not yet'}
            </div>
          </div>
        </div>

        <StepFooter
          backHref="/intake/5"
          submitLabel="Build my campaign plan"
          submitLoading={loading}
          helperText="We'll generate a multi-week dated plan from this in a moment."
        />
      </div>
    </form>
  )
}

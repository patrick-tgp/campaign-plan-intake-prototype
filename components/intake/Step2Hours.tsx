'use client'

// Step 2 — Candidate's own hours per day (Mon-Sun).
// PRD §User Stories § Seed Campaign State — "Submit own hours/day (Mon-Sun)".
// Pattern: H1 + Mon-Sun row of small number inputs + total summary +
// continue button.

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { StepFooter } from './StepFooter'
import { initialIntake, type WeeklyHours } from '@/lib/fixtures'

const DAYS: Array<{ key: keyof WeeklyHours; label: string; short: string }> = [
  { key: 'mon', label: 'Monday', short: 'M' },
  { key: 'tue', label: 'Tuesday', short: 'T' },
  { key: 'wed', label: 'Wednesday', short: 'W' },
  { key: 'thu', label: 'Thursday', short: 'T' },
  { key: 'fri', label: 'Friday', short: 'F' },
  { key: 'sat', label: 'Saturday', short: 'S' },
  { key: 'sun', label: 'Sunday', short: 'S' },
]

export function Step2Hours() {
  const router = useRouter()
  const [hours, setHours] = useState<WeeklyHours>(initialIntake.candidateHours)
  const [loading, setLoading] = useState(false)

  const total = Object.values(hours).reduce((a, b) => a + b, 0)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => router.push('/intake/3'), 250)
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1 className="py-10 text-center text-3xl font-semibold font-opensans">
        How much time can you give, day by day?
      </h1>

      <div className="px-2 md:px-6 pb-10 space-y-6">
        <p className="text-base font-opensans text-gray-700">
          Estimate the hours you can put in on each day of the week. Be honest —
          we'll size door-knocking and phone-banking to your real schedule, not
          a wishful one. You can update this any week if it changes.
        </p>

        <div className="grid grid-cols-7 gap-2">
          {DAYS.map((day) => (
            <div key={day.key} className="flex flex-col items-center gap-1">
              <label
                htmlFor={`hours-${day.key}`}
                className="text-xs font-medium font-opensans text-gray-600 uppercase"
                title={day.label}
              >
                {day.short}
              </label>
              <input
                id={`hours-${day.key}`}
                type="number"
                min={0}
                max={24}
                step={0.5}
                value={hours[day.key]}
                onChange={(e) =>
                  setHours((h) => ({
                    ...h,
                    [day.key]: Number(e.target.value) || 0,
                  }))
                }
                className="w-full h-12 rounded-md border border-gray-300 bg-white text-center text-base font-opensans focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-md bg-indigo-50 px-4 py-3 text-sm font-opensans">
          <span className="text-gray-700">Your weekly total</span>
          <span className="font-semibold text-primary">
            {total} {total === 1 ? 'hour' : 'hours'}
          </span>
        </div>

        <div className="rounded-md bg-secondary-background border border-secondary-light p-4 text-sm font-opensans">
          <p className="font-medium text-gray-900 mb-2">
            How this shapes your plan
          </p>
          <p className="text-gray-700 mb-3">
            Your day-by-day hours determine how much voter contact you can do
            without spending a dollar:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-700">
            <li>
              <strong>Door-knocking sessions</strong> — sized at 20 doors per
              hour, scheduled on the days you're actually free.
            </li>
            <li>
              <strong>Phone-bank sessions</strong> — sized at 20 calls per
              hour, again only on days you have time.
            </li>
            <li>
              <strong>Free-channel reach</strong> — your weekly total decides
              how many voters the plan can reach without paid outreach.
            </li>
          </ul>
        </div>

        <StepFooter
          backHref="/intake/1"
          submitLabel="Continue"
          submitLoading={loading}
        />
      </div>
    </form>
  )
}

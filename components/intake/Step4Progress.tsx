'use client'

// Step 4 — Voter-contact progress to date.
// PRD §User Stories § Seed Campaign State — "Report voter-contact progress".
// Single number input + context about the 5×win-number goal.

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Users } from 'lucide-react'
import { StepFooter } from './StepFooter'
import {
  initialIntake,
  campaign,
} from '@/lib/fixtures'

export function Step4Progress() {
  const router = useRouter()
  const [contacted, setContacted] = useState<string>(
    String(initialIntake.votersContactedToDate),
  )
  const [loading, setLoading] = useState(false)

  const goal = campaign.raceTargetMetrics.voterContactGoal
  const winNumber = campaign.raceTargetMetrics.winNumber
  const numContacted = Number(contacted) || 0
  const remaining = Math.max(0, goal - numContacted)
  const fmt = (n: number) => n.toLocaleString('en-US')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => router.push('/intake/5'), 250)
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1 className="py-10 text-center text-3xl font-semibold font-opensans">
        How many voters have you talked to so far?
      </h1>

      <div className="px-2 md:px-6 pb-10 space-y-6">
        <p className="text-base font-opensans text-gray-700">
          You need <strong>{fmt(winNumber)}</strong> votes to win this race.
          To get there, the plan aims for <strong>{fmt(goal)}</strong> total
          voter contacts. Tell us how many you've already done — we'll only
          schedule what's left.
        </p>

        <div>
          <label
            htmlFor="contacted"
            className="block text-sm font-medium font-opensans text-gray-700 mb-2"
          >
            Voters you've contacted so far
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Users size={18} className="text-gray-400" />
            </div>
            <input
              id="contacted"
              type="number"
              min={0}
              step={1}
              required
              inputMode="numeric"
              value={contacted}
              onChange={(e) => setContacted(e.target.value)}
              placeholder="0"
              className="w-full h-12 rounded-md border border-gray-300 bg-white pl-9 pr-3 text-base font-opensans focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
          </div>
          <p className="mt-2 text-xs text-gray-500 font-opensans">
            Count every door knocked, call made, and text sent.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-md border border-gray-200 bg-white p-4 text-center">
            <div className="text-xs font-opensans text-gray-500 uppercase tracking-wide">
              Done so far
            </div>
            <div className="text-2xl font-semibold text-primary font-opensans mt-1">
              {fmt(numContacted)}
            </div>
          </div>
          <div className="rounded-md border border-gray-200 bg-white p-4 text-center">
            <div className="text-xs font-opensans text-gray-500 uppercase tracking-wide">
              Still to do
            </div>
            <div className="text-2xl font-semibold text-tertiary font-opensans mt-1">
              {fmt(remaining)}
            </div>
          </div>
        </div>

        <div className="rounded-md bg-secondary-background border border-secondary-light p-4 text-sm font-opensans">
          <p className="font-medium text-gray-900 mb-2">
            How this shapes your plan
          </p>
          <p className="text-gray-700 mb-3">
            The number you enter tells the plan how much voter contact you
            still have left to do:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-700">
            <li>
              <strong>Progress toward your goal</strong> — every door, call,
              text, and event counts toward your {fmt(goal)} total.
            </li>
            <li>
              <strong>What's left to schedule</strong> — the plan only
              schedules what you haven't done yet, so you don't repeat work.
            </li>
            <li>
              <strong>Weekly targets</strong> — what's left gets divided across
              the weeks before election day, so each week's tasks keep you on
              pace.
            </li>
          </ul>
        </div>

        <StepFooter
          backHref="/intake/3"
          submitLabel="Continue"
          submitLoading={loading}
        />
      </div>
    </form>
  )
}

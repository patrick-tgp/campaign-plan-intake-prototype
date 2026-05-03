'use client'

// Mirrors gp-webapp/app/dashboard/components/campaignManager/ProgressSection.tsx
// — Card with progress bar, "voters contacted" + "voter contacts needed to win"
// numbers, "Record voter contacts" link.
//
// After a weekly check-in, the contacted total = initial intake count + sum
// of this week's per-channel logged contacts (from CheckInPayload).
import { Info } from 'lucide-react'
import { Card } from './Card'
import { campaign, initialIntake } from '@/lib/fixtures'
import { useCheckInPayload } from '@/lib/useCheckInPayload'

const fmt = (n: number) => n.toLocaleString('en-US')

export function ProgressSection() {
  const { payload } = useCheckInPayload()

  const needed = campaign.raceTargetMetrics.voterContactGoal
  const fromCheckIn = payload
    ? payload.perChannel.textsSent +
      payload.perChannel.robocallsDialed +
      payload.perChannel.doorsKnocked +
      payload.perChannel.volunteerCalls
    : 0
  const contacted = initialIntake.votersContactedToDate + fromCheckIn
  const progress = needed > 0 ? Math.min((contacted / needed) * 100, 100) : 0

  return (
    <Card className="gap-0 p-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-gray-200 p-6">
        <div className="text-lg font-semibold font-opensans whitespace-nowrap">
          Campaign progress
        </div>
        <button
          type="button"
          className="text-sm text-primary cursor-pointer hover:underline font-opensans bg-transparent border-0 p-0"
        >
          Record voter contacts
        </button>
      </div>
      <div className="flex flex-col gap-3 p-6">
        <div
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="w-full h-2 rounded-full bg-gray-200 overflow-hidden"
        >
          <div
            className="h-full bg-primary transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex w-full flex-wrap justify-between items-center gap-x-4 gap-y-1 text-sm font-normal font-opensans">
          <div>
            {fmt(contacted)} voters contacted
            {fromCheckIn > 0 && (
              <span className="ml-2 text-xs text-success-dark">
                +{fmt(fromCheckIn)} this week
              </span>
            )}
          </div>
          <div className="cursor-pointer flex items-center gap-2 text-gray-700">
            <div>{fmt(needed)} voter contacts needed to win</div>
            <Info className="inline-block" size={16} />
          </div>
        </div>
      </div>
    </Card>
  )
}

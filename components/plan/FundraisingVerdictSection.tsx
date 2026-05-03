// New section, no direct production analog. Surfaces PRD §User Flow Output 2:
// "An initial fundraising target (total + weekly) and a clear channel-mix
// verdict." Visually consistent with the other Cards on the dashboard.
import { Card } from './Card'
import { fundraisingTarget, channelVerdict } from '@/lib/fixtures'

const fmt = (n: number) => `$${n.toLocaleString('en-US')}`

export function FundraisingVerdictSection() {
  return (
    <Card className="gap-0 p-0">
      <div className="flex items-baseline justify-between gap-x-4 gap-y-1 border-b border-gray-200 p-6">
        <div className="text-lg font-semibold font-opensans">
          Fundraising target & channel mix
        </div>
      </div>
      <div className="p-6 flex flex-col gap-6">
        {/* Plain-language rationale (no verdict pill) */}
        <p className="text-sm font-opensans text-gray-700">
          {channelVerdict.rationale}
        </p>

        {/* Numbers row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-md border border-gray-200 p-4">
            <div className="text-xs font-opensans text-gray-500 uppercase tracking-wide">
              Available now
            </div>
            <div className="text-2xl font-semibold text-primary font-opensans mt-1">
              {fmt(fundraisingTarget.availableBudget)}
            </div>
          </div>
          <div className="rounded-md border border-gray-200 p-4">
            <div className="text-xs font-opensans text-gray-500 uppercase tracking-wide">
              Still to raise
            </div>
            <div className="text-2xl font-semibold text-tertiary font-opensans mt-1">
              {fmt(fundraisingTarget.totalGoal)}
            </div>
            <div className="text-xs text-gray-500 font-opensans mt-1">
              On top of your {fmt(fundraisingTarget.availableBudget)}. Together
              that's {fmt(fundraisingTarget.recommendedPlanCost)} — enough to
              fund 8 text campaigns to all cell-phone voters.
            </div>
          </div>
          <div className="rounded-md border border-gray-200 p-4">
            <div className="text-xs font-opensans text-gray-500 uppercase tracking-wide">
              Weekly target
            </div>
            <div className="text-2xl font-semibold text-secondary-dark font-opensans mt-1">
              {fmt(fundraisingTarget.weeklyTarget)}
            </div>
            <div className="text-xs text-gray-500 font-opensans mt-1">
              Per week to close the gap by election day (
              {fundraisingTarget.weeksRemaining} weeks).
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

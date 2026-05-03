'use client'

// New section, no direct production analog. Surfaces PRD §User Flow Output 2:
// "An initial fundraising target (total + weekly) and a clear channel-mix
// verdict." Rationale + numbers recompute when the candidate updates their
// budget on the weekly check-in.
import { Card } from './Card'
import {
  fundraisingTarget,
  voterFile,
  initialIntake,
  COST_PER_TEXT,
  COST_PER_ROBOCALL,
  RECOMMENDED_TEXT_CAMPAIGNS,
} from '@/lib/fixtures'
import { useCheckInPayload } from '@/lib/useCheckInPayload'

const fmt = (n: number) => `$${n.toLocaleString('en-US')}`

function buildRationale(budget: number): string {
  const textCampaignCost = voterFile.cellPhoneVoters * COST_PER_TEXT // $112
  const robocallCampaignCost = voterFile.landlineVoters * COST_PER_ROBOCALL // $63
  const recommended = textCampaignCost * RECOMMENDED_TEXT_CAMPAIGNS // $896
  const affordableText = Math.floor(budget / textCampaignCost)
  const remainingAfterTexts = budget - affordableText * textCampaignCost
  const affordableRobocall = Math.floor(
    remainingAfterTexts / robocallCampaignCost,
  )

  if (budget < textCampaignCost && budget < robocallCampaignCost) {
    return `Your ${fmt(budget)} budget can't fund any text or robocall campaigns. Plan leans heavily on door-knocking and adds weekly fundraising blocks to grow your budget.`
  }
  if (budget >= recommended) {
    return `Your ${fmt(budget)} budget covers the full 8-campaign mass-outreach cadence. Plan leans on text and robocall outreach with door-knocking and phone-banking as backup.`
  }
  return `Your ${fmt(budget)} budget covers about ${affordableText} text campaign${
    affordableText === 1 ? '' : 's'
  } and ${affordableRobocall} robocall${
    affordableRobocall === 1 ? '' : 's'
  } — short of the 8 text campaigns the recommended cadence wants. Plan leans on door-knocking and adds weekly fundraising blocks to grow your budget.`
}

export function FundraisingVerdictSection() {
  const { payload } = useCheckInPayload()

  const currentBudget =
    payload && payload.budgetChanged && payload.newBudget != null
      ? payload.newBudget
      : initialIntake.availableBudget

  const recommendedPlanCost = fundraisingTarget.recommendedPlanCost
  const totalGoal = Math.max(0, recommendedPlanCost - currentBudget)
  const weeklyTarget = Math.ceil(
    totalGoal / Math.max(1, fundraisingTarget.weeksRemaining),
  )
  const rationale = buildRationale(currentBudget)
  const budgetChangedThisWeek =
    payload && payload.budgetChanged && payload.newBudget != null

  return (
    <Card className="gap-0 p-0">
      <div className="flex items-baseline justify-between gap-x-4 gap-y-1 border-b border-gray-200 p-6">
        <div className="text-lg font-semibold font-opensans">
          Fundraising target & channel mix
        </div>
        {budgetChangedThisWeek && (
          <span className="text-xs text-success-dark font-opensans font-medium">
            Updated this week
          </span>
        )}
      </div>
      <div className="p-6 flex flex-col gap-6">
        {/* Plain-language rationale */}
        <p className="text-sm font-opensans text-gray-700">{rationale}</p>

        {/* Numbers row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-md border border-gray-200 p-4">
            <div className="text-xs font-opensans text-gray-500 uppercase tracking-wide">
              Available now
            </div>
            <div className="text-2xl font-semibold text-primary font-opensans mt-1">
              {fmt(currentBudget)}
            </div>
          </div>
          <div className="rounded-md border border-gray-200 p-4">
            <div className="text-xs font-opensans text-gray-500 uppercase tracking-wide">
              Still to raise
            </div>
            <div className="text-2xl font-semibold text-tertiary font-opensans mt-1">
              {fmt(totalGoal)}
            </div>
            <div className="text-xs text-gray-500 font-opensans mt-1">
              On top of your {fmt(currentBudget)}. Together that's{' '}
              {fmt(recommendedPlanCost)} — enough to fund 8 text campaigns to
              all cell-phone voters.
            </div>
          </div>
          <div className="rounded-md border border-gray-200 p-4">
            <div className="text-xs font-opensans text-gray-500 uppercase tracking-wide">
              Weekly target
            </div>
            <div className="text-2xl font-semibold text-secondary-dark font-opensans mt-1">
              {fmt(weeklyTarget)}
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

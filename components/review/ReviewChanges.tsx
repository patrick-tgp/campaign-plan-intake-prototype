'use client'

// Reweighting "review changes" diff screen.
// PRD §Design Paradigms § Paradigm 1 — "before/after diff view, accept/reject
// confirmation". Derives the diff from the localStorage-saved check-in
// payload. Falls back to the static fixture diff if no payload is present
// (so direct-linking the route still demos something coherent).

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowRight,
  Plus,
  Minus,
  RefreshCw,
  Calendar,
  DollarSign,
  Users,
  Megaphone,
  Target,
} from 'lucide-react'
import { Card } from '@/components/plan/Card'
import { Button } from '@/components/ui/Button'
import {
  reviewChangesDiff,
  initialIntake,
  fundraisingTarget,
  campaign,
  COST_PER_TEXT,
  RECOMMENDED_TEXT_CAMPAIGNS,
  type PlanChange,
  type Volunteer,
  type WeeklyHours,
} from '@/lib/fixtures'
import {
  loadCheckIn,
  totalWeeklyHours,
  type CheckInPayload,
} from '@/lib/checkInStorage'

const fmtMoney = (n: number) => `$${n.toLocaleString('en-US')}`
const fmtNum = (n: number) => n.toLocaleString('en-US')

const KIND_META: Record<
  PlanChange['kind'],
  {
    icon: React.ComponentType<{ size?: number; className?: string }>
    bg: string
    label: string
  }
> = {
  added: { icon: Plus, bg: 'bg-success-background text-success-dark', label: 'Added' },
  removed: { icon: Minus, bg: 'bg-error-background text-error-dark', label: 'Removed' },
  modified: { icon: RefreshCw, bg: 'bg-info-background text-info-dark', label: 'Modified' },
  rescheduled: { icon: Calendar, bg: 'bg-tertiary-background text-tertiary-dark', label: 'Rescheduled' },
}

const AREA_ICON: Record<
  PlanChange['area'],
  React.ComponentType<{ size?: number; className?: string }>
> = {
  fundraising: DollarSign,
  volunteer: Users,
  'channel-mix': Megaphone,
  'voter-reach': Target,
  tasks: Calendar,
}

type Snapshot = {
  availableBudget: number
  weeklyFundraisingTarget: number
  volunteerCount: number
  weeklyDoorKnockHours: number
  weeklyPhoneBankHours: number
  voterReachesRetired: number
  voterReachesRemaining: number
}

type Diff = {
  before: Snapshot
  after: Snapshot
  changes: PlanChange[]
  source: 'payload' | 'fixture'
}

// Volunteer-derived weekly capacity per channel. Per the PRD, door-knock-only
// volunteers can't be assigned phone-bank work, and vice versa. "Both"
// volunteers count toward both channels.
function volunteerCapacity(volunteers: Volunteer[]): {
  doorKnock: number
  phoneBank: number
} {
  let doorKnock = 0
  let phoneBank = 0
  for (const v of volunteers) {
    const hrs = totalWeeklyHours(v.hoursPerDay)
    if (v.channel === 'door-knock' || v.channel === 'both') doorKnock += hrs
    if (v.channel === 'phone-bank' || v.channel === 'both') phoneBank += hrs
  }
  return { doorKnock, phoneBank }
}

function computeWeeklyFundraisingTarget(
  availableBudget: number,
  weeksRemaining: number,
): number {
  const recommended =
    fundraisingTarget.recommendedPlanCost ||
    /* derive defensively */ 3200 *
      RECOMMENDED_TEXT_CAMPAIGNS *
      COST_PER_TEXT
  const gap = Math.max(0, recommended - availableBudget)
  return Math.ceil(gap / Math.max(1, weeksRemaining))
}

function buildDiff(payload: CheckInPayload | null): Diff {
  // The "before" state is whatever was seeded at intake. (This prototype
  // doesn't track multiple historical check-ins.)
  const beforeBudget = initialIntake.availableBudget
  const beforeHours = initialIntake.candidateHours
  const beforeVolunteers = initialIntake.volunteers
  const beforeRetired = initialIntake.votersContactedToDate
  const beforeCapacity = volunteerCapacity(beforeVolunteers)
  const goal = campaign.raceTargetMetrics.voterContactGoal
  const weeksRemaining = fundraisingTarget.weeksRemaining

  const before: Snapshot = {
    availableBudget: beforeBudget,
    weeklyFundraisingTarget: computeWeeklyFundraisingTarget(
      beforeBudget,
      weeksRemaining,
    ),
    volunteerCount: beforeVolunteers.length,
    weeklyDoorKnockHours: beforeCapacity.doorKnock,
    weeklyPhoneBankHours: beforeCapacity.phoneBank,
    voterReachesRetired: beforeRetired,
    voterReachesRemaining: Math.max(0, goal - beforeRetired),
  }

  if (!payload) {
    // No payload — fall back to the static fixture diff.
    return {
      before: { ...before, ...reviewChangesDiff.before },
      after: { ...before, ...reviewChangesDiff.after },
      changes: reviewChangesDiff.changes,
      source: 'fixture',
    }
  }

  // Derive "after" from the payload, leaving any unchanged piece equal to
  // the "before" value so the diff cells don't show false changes.
  const afterBudget = payload.budgetChanged
    ? payload.newBudget ?? beforeBudget
    : beforeBudget
  const afterHours = payload.availChanged
    ? payload.newHours ?? beforeHours
    : beforeHours
  const afterVolunteers = payload.volChanged
    ? payload.newVolunteers ?? beforeVolunteers
    : beforeVolunteers
  const afterCapacity = volunteerCapacity(afterVolunteers)

  const weeklyContacts =
    payload.perChannel.textsSent +
    payload.perChannel.robocallsDialed +
    payload.perChannel.doorsKnocked +
    payload.perChannel.volunteerCalls
  const afterRetired = beforeRetired + weeklyContacts

  const after: Snapshot = {
    availableBudget: afterBudget,
    weeklyFundraisingTarget: computeWeeklyFundraisingTarget(
      afterBudget,
      weeksRemaining,
    ),
    volunteerCount: afterVolunteers.length,
    weeklyDoorKnockHours: afterCapacity.doorKnock,
    weeklyPhoneBankHours: afterCapacity.phoneBank,
    voterReachesRetired: afterRetired,
    voterReachesRemaining: Math.max(0, goal - afterRetired),
  }

  // Build the itemised plan-changes list from actual deltas.
  const changes: PlanChange[] = []

  // 1. This week's voter contact (always reported)
  if (weeklyContacts > 0) {
    const breakdown: string[] = []
    if (payload.perChannel.doorsKnocked > 0)
      breakdown.push(`${fmtNum(payload.perChannel.doorsKnocked)} doors knocked`)
    if (payload.perChannel.volunteerCalls > 0)
      breakdown.push(
        `${fmtNum(payload.perChannel.volunteerCalls)} volunteer calls`,
      )
    if (payload.perChannel.textsSent > 0)
      breakdown.push(`${fmtNum(payload.perChannel.textsSent)} texts sent`)
    if (payload.perChannel.robocallsDialed > 0)
      breakdown.push(
        `${fmtNum(payload.perChannel.robocallsDialed)} robocalls dialed`,
      )
    changes.push({
      kind: 'modified',
      area: 'voter-reach',
      summary: `You logged ${fmtNum(weeklyContacts)} voter contacts this week`,
      detail: `${breakdown.join(' · ')}. Total retired: ${fmtNum(afterRetired)} of ${fmtNum(goal)}.`,
    })
  }

  // 2. Budget change → recomputes weekly fundraising target
  if (payload.budgetChanged && afterBudget !== beforeBudget) {
    const direction = afterBudget > beforeBudget ? 'up' : 'down'
    changes.push({
      kind: 'modified',
      area: 'fundraising',
      summary: `Available budget went ${direction} from ${fmtMoney(beforeBudget)} to ${fmtMoney(afterBudget)}`,
      detail: `Weekly fundraising target updates from ${fmtMoney(before.weeklyFundraisingTarget)} to ${fmtMoney(after.weeklyFundraisingTarget)}.`,
    })
  }

  // 3. Availability change
  if (payload.availChanged && payload.newHours) {
    const beforeTotal = totalWeeklyHours(beforeHours)
    const afterTotal = totalWeeklyHours(payload.newHours)
    if (beforeTotal !== afterTotal) {
      changes.push({
        kind: 'modified',
        area: 'channel-mix',
        summary: `Your weekly hours changed from ${beforeTotal} to ${afterTotal} hrs/wk`,
        detail:
          'Door-knock and phone-bank session sizing updated to match.',
      })
    }
  }

  // 4. Volunteer roster diffs (added / removed / modified)
  if (payload.volChanged && payload.newVolunteers) {
    const byIdBefore = new Map(beforeVolunteers.map((v) => [v.id, v]))
    const byIdAfter = new Map(payload.newVolunteers.map((v) => [v.id, v]))

    // Removed
    for (const [id, v] of byIdBefore) {
      if (!byIdAfter.has(id)) {
        const hrs = totalWeeklyHours(v.hoursPerDay)
        changes.push({
          kind: 'removed',
          area: 'volunteer',
          summary: `${v.name || 'Unnamed volunteer'} dropped from the roster`,
          detail: `Lost ${hrs} hrs/wk on ${formatChannel(v.channel)}.`,
        })
      }
    }

    // Added
    for (const [id, v] of byIdAfter) {
      if (!byIdBefore.has(id)) {
        const hrs = totalWeeklyHours(v.hoursPerDay)
        const name = v.name || 'New volunteer'
        changes.push({
          kind: 'added',
          area: 'volunteer',
          summary: `${name} joined the roster`,
          detail: `Adds ${hrs} hrs/wk on ${formatChannel(v.channel)}.`,
        })
      }
    }

    // Modified — same id, but name/channel/hours changed
    for (const [id, after] of byIdAfter) {
      const before = byIdBefore.get(id)
      if (!before) continue
      const beforeHrs = totalWeeklyHours(before.hoursPerDay)
      const afterHrs = totalWeeklyHours(after.hoursPerDay)
      const channelChanged = before.channel !== after.channel
      const hoursChanged = beforeHrs !== afterHrs
      const nameChanged = before.name !== after.name
      if (channelChanged || hoursChanged || nameChanged) {
        const parts: string[] = []
        if (nameChanged && before.name && after.name)
          parts.push(`renamed from "${before.name}" to "${after.name}"`)
        if (channelChanged)
          parts.push(
            `channel ${formatChannel(before.channel)} → ${formatChannel(after.channel)}`,
          )
        if (hoursChanged) parts.push(`${beforeHrs} → ${afterHrs} hrs/wk`)
        changes.push({
          kind: 'modified',
          area: 'volunteer',
          summary: `${after.name || before.name || 'Volunteer'} updated`,
          detail: parts.join(' · '),
        })
      }
    }
  }

  // 5. If nothing else moved, surface a "no plan changes" placeholder so the
  // list never renders empty.
  if (changes.length === 0) {
    changes.push({
      kind: 'modified',
      area: 'tasks',
      summary: 'No deltas this week — plan stays as-is',
      detail:
        "You confirmed nothing has changed. We'll check back in next week.",
    })
  }

  return { before, after, changes, source: 'payload' }
}

function formatChannel(c: 'door-knock' | 'phone-bank' | 'both'): string {
  return c === 'door-knock'
    ? 'door-knock only'
    : c === 'phone-bank'
      ? 'phone-bank only'
      : 'both channels'
}

export function ReviewChanges() {
  const router = useRouter()
  const [accepted, setAccepted] = useState(false)
  // Render fixture diff initially (SSR-safe), then upgrade to payload-derived
  // on mount.
  const [payload, setPayload] = useState<CheckInPayload | null>(null)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setPayload(loadCheckIn())
    setHydrated(true)
  }, [])

  const diff = useMemo(() => buildDiff(payload), [payload])
  const { before, after, changes, source } = diff

  const handleAccept = () => {
    setAccepted(true)
    setTimeout(() => router.push('/dashboard'), 600)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-semibold font-opensans">
          Review your updated plan
        </h1>
        <p className="text-sm text-gray-700 font-opensans mt-1">
          Here's what's changing based on this week's check-in. Accept to
          apply, or go back and adjust.
        </p>
        {hydrated && source === 'fixture' && (
          <p className="text-xs text-gray-500 font-opensans mt-2 italic">
            (Direct nav — showing sample diff. Run the check-in from the
            dashboard to see your real entries reflected here.)
          </p>
        )}
      </div>

      {/* Snapshot */}
      <Card className="gap-0 p-0">
        <div className="border-b border-gray-200 p-6">
          <div className="text-lg font-semibold font-opensans">Snapshot</div>
          <div className="text-sm text-gray-600 font-opensans mt-1">
            Key metrics before vs. after this check-in.
          </div>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-3">
          <SnapshotRow
            label="Available budget"
            before={fmtMoney(before.availableBudget)}
            after={fmtMoney(after.availableBudget)}
            improved={after.availableBudget >= before.availableBudget}
          />
          <SnapshotRow
            label="Weekly fundraising target"
            before={fmtMoney(before.weeklyFundraisingTarget)}
            after={fmtMoney(after.weeklyFundraisingTarget)}
            improved={
              after.weeklyFundraisingTarget <= before.weeklyFundraisingTarget
            }
          />
          <SnapshotRow
            label="Volunteer count"
            before={String(before.volunteerCount)}
            after={String(after.volunteerCount)}
          />
          <SnapshotRow
            label="Door-knock hrs/week (volunteers)"
            before={`${before.weeklyDoorKnockHours} hrs`}
            after={`${after.weeklyDoorKnockHours} hrs`}
          />
          <SnapshotRow
            label="Phone-bank hrs/week (volunteers)"
            before={`${before.weeklyPhoneBankHours} hrs`}
            after={`${after.weeklyPhoneBankHours} hrs`}
          />
          <SnapshotRow
            label="Voter contacts logged"
            before={fmtNum(before.voterReachesRetired)}
            after={fmtNum(after.voterReachesRetired)}
            improved={after.voterReachesRetired >= before.voterReachesRetired}
          />
        </div>
      </Card>

      {/* Itemised changes */}
      <Card className="gap-0 p-0">
        <div className="border-b border-gray-200 p-6">
          <div className="text-lg font-semibold font-opensans">
            Plan changes
          </div>
          <div className="text-sm text-gray-600 font-opensans mt-1">
            {changes.length} {changes.length === 1 ? 'adjustment' : 'adjustments'}{' '}
            based on your deltas + this week's race-environment signal.
          </div>
        </div>
        <ul className="list-none p-0 m-0">
          {changes.map((c, i) => {
            const Meta = KIND_META[c.kind]
            const AreaIcon = AREA_ICON[c.area]
            const KindIcon = Meta.icon
            return (
              <li
                key={i}
                className="border-b border-gray-100 last:border-b-0 p-6 flex gap-4 items-start"
              >
                <div className="flex flex-col items-center gap-1.5 shrink-0">
                  <div
                    className={
                      'size-8 rounded-full flex items-center justify-center ' +
                      Meta.bg
                    }
                  >
                    <KindIcon size={14} />
                  </div>
                  <span className="text-[10px] font-medium font-opensans uppercase tracking-wide text-gray-500">
                    {Meta.label}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-gray-500 font-opensans mb-1 capitalize">
                    <AreaIcon size={12} />
                    {c.area.replace('-', ' ')}
                  </div>
                  <div className="font-medium text-gray-900 font-opensans">
                    {c.summary}
                  </div>
                  {c.detail && (
                    <div className="text-sm text-gray-600 font-opensans mt-1">
                      {c.detail}
                    </div>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </Card>

      {/* Accept / Reject */}
      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        <Button
          variant="outline"
          size="lg"
          onClick={() => router.push('/dashboard')}
        >
          Back to dashboard
        </Button>
        <Button size="lg" onClick={handleAccept} loading={accepted}>
          {accepted ? 'Applying' : 'Accept and apply'}
          {!accepted && <ArrowRight size={16} className="ml-2" />}
        </Button>
      </div>
    </div>
  )
}

function SnapshotRow({
  label,
  before,
  after,
  improved,
}: {
  label: string
  before: string
  after: string
  improved?: boolean
}) {
  const sameValue = before === after
  return (
    <div className="rounded-md border border-gray-200 p-4">
      <div className="text-xs font-opensans text-gray-500 uppercase tracking-wide">
        {label}
      </div>
      <div className="mt-2 flex items-center gap-2 font-opensans">
        {sameValue ? (
          <span className="text-base font-semibold text-gray-900">{after}</span>
        ) : (
          <>
            <span className="text-sm text-gray-400 line-through">{before}</span>
            <ArrowRight size={14} className="text-gray-400" />
            <span
              className={
                'text-base font-semibold ' +
                (improved === true
                  ? 'text-success-dark'
                  : improved === false
                    ? 'text-error-dark'
                    : 'text-gray-900')
              }
            >
              {after}
            </span>
          </>
        )}
      </div>
      {sameValue && (
        <div className="text-xs text-gray-400 font-opensans mt-1">
          unchanged
        </div>
      )}
    </div>
  )
}

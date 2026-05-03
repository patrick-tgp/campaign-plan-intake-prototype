'use client'

// Acknowledgement modal that appears on /dashboard right after the user
// submits a weekly check-in (and accepts the review-changes diff). Lists
// what materially changed in the plan; the user must click "Got it" to
// dismiss before continuing.
import { useEffect, useMemo, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { Dialog, DialogContent } from '@/components/ui/Dialog'
import { Button } from '@/components/ui/Button'
import { initialIntake, tasks } from '@/lib/fixtures'
import {
  loadAcknowledgedAt,
  saveAcknowledgedAt,
  totalWeeklyHours,
} from '@/lib/checkInStorage'
import { useCheckInPayload } from '@/lib/useCheckInPayload'

const fmt = (n: number) => n.toLocaleString('en-US')
const fmtMoney = (n: number) => `$${n.toLocaleString('en-US')}`

export function PlanRebalanceLauncher() {
  const { payload, hydrated } = useCheckInPayload()
  const [open, setOpen] = useState(false)
  const [ack, setAck] = useState<string | null>(null)

  useEffect(() => {
    setAck(loadAcknowledgedAt())
  }, [])

  const changes = useMemo<string[]>(() => {
    if (!payload) return []
    const out: string[] = []

    const totalContacts =
      payload.perChannel.textsSent +
      payload.perChannel.robocallsDialed +
      payload.perChannel.doorsKnocked +
      payload.perChannel.volunteerCalls
    if (totalContacts > 0) {
      out.push(
        `${fmt(totalContacts)} voter contact${
          totalContacts === 1 ? '' : 's'
        } logged this week — running total moved up.`,
      )
    }

    if (
      payload.budgetChanged &&
      payload.newBudget != null &&
      payload.newBudget !== initialIntake.availableBudget
    ) {
      const direction =
        payload.newBudget > initialIntake.availableBudget
          ? 'increased'
          : 'decreased'
      out.push(
        `Budget ${direction} from ${fmtMoney(initialIntake.availableBudget)} to ${fmtMoney(payload.newBudget)} — fundraising target and channel mix rebalanced.`,
      )
    }

    if (payload.availChanged && payload.newHours) {
      const oldTotal = totalWeeklyHours(initialIntake.candidateHours)
      const newTotal = totalWeeklyHours(payload.newHours)
      if (oldTotal !== newTotal) {
        out.push(
          `Your weekly hours moved from ${oldTotal} to ${newTotal} — door-knock and phone-bank sizing updated.`,
        )
      }
    }

    if (payload.volChanged && payload.newVolunteers) {
      const beforeNames = new Set(
        initialIntake.volunteers.map((v) => v.name).filter(Boolean),
      )
      const afterNames = new Set(
        payload.newVolunteers.map((v) => v.name).filter(Boolean),
      )
      const removed = [...beforeNames].filter((n) => !afterNames.has(n))
      const added = [...afterNames].filter((n) => !beforeNames.has(n))

      const droppedTasks = tasks.filter(
        (t) =>
          t.assignee &&
          t.assignee !== 'You' &&
          !afterNames.has(t.assignee),
      ).length

      if (removed.length > 0) {
        out.push(
          `${removed.join(', ')} dropped from your roster — ${droppedTasks} task${
            droppedTasks === 1 ? '' : 's'
          } removed from the plan.`,
        )
      }
      if (added.length > 0) {
        out.push(
          `${added.join(', ')} added to your roster — capacity recalculated for the weeks ahead.`,
        )
      }
    }

    return out
  }, [payload])

  useEffect(() => {
    if (!hydrated || !payload || changes.length === 0) return
    if (ack !== payload.submittedAt) {
      setOpen(true)
    }
  }, [hydrated, payload, changes.length, ack])

  const handleClose = () => {
    setOpen(false)
    if (payload) {
      saveAcknowledgedAt(payload.submittedAt)
      setAck(payload.submittedAt)
    }
  }

  if (changes.length === 0) return null

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) handleClose()
        else setOpen(o)
      }}
    >
      <DialogContent
        title="Plan rebalanced"
        className="max-w-md p-0 overflow-hidden"
      >
        <div className="px-6 pt-8 pb-4 text-center">
          <div className="mx-auto size-12 rounded-full bg-success-background flex items-center justify-center text-success-dark mb-4">
            <Sparkles size={22} />
          </div>
          <h2 className="text-xl font-semibold font-opensans text-gray-900">
            Plan rebalanced
          </h2>
          <p className="text-sm text-gray-700 font-opensans mt-2">
            Based on this week's check-in, here's what we changed:
          </p>
        </div>
        <ul className="list-none p-0 m-0 px-6 pb-6 space-y-3 text-sm font-opensans text-gray-800">
          {changes.map((c, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="size-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <div className="border-t border-gray-200 px-6 py-4 flex justify-end bg-gray-50">
          <Button onClick={handleClose}>Got it</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

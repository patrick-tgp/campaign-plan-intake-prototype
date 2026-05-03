'use client'

// Mirrors gp-webapp/app/dashboard/components/tasks/LogTaskModal.tsx — a small
// dialog that asks "How many [doors/calls/...] did you [knock/make/...]?"
// when a logging-eligible task is checked off. Heading + label tables match
// production's TASK_TYPE_HEADINGS / TASK_TYPE_LABELS.
import { useState } from 'react'
import { Dialog, DialogContent } from '@/components/ui/Dialog'
import { Button } from '@/components/ui/Button'
import type { CampaignTask } from '@/lib/fixtures'

type LoggableFlow = 'text' | 'robocall' | 'doorKnocking' | 'phoneBanking' | 'events'

const HEADINGS: Record<LoggableFlow, string> = {
  text: 'How many text messages did you schedule?',
  robocall: 'How many robocalls did you schedule?',
  doorKnocking: 'How many doors did you knock?',
  phoneBanking: 'How many calls did you make?',
  events: 'How many voters did you meet?',
}

const LABELS: Record<LoggableFlow, string> = {
  text: 'Text Messages Scheduled',
  robocall: 'Robocalls Scheduled',
  doorKnocking: 'Doors Knocked',
  phoneBanking: 'Calls Made',
  events: 'Voters Met',
}

export function isLoggable(
  flow: CampaignTask['flowType'],
): flow is LoggableFlow {
  return (
    flow === 'text' ||
    flow === 'robocall' ||
    flow === 'doorKnocking' ||
    flow === 'phoneBanking' ||
    flow === 'events'
  )
}

export function LogTaskModal({
  open,
  onOpenChange,
  flowType,
  defaultValue,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  flowType: LoggableFlow
  defaultValue?: number
  onSubmit: (value: number) => void
}) {
  const [value, setValue] = useState<string>(
    defaultValue != null ? String(defaultValue) : '',
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(parseInt(value || '0', 10))
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={HEADINGS[flowType]}>
        <form onSubmit={handleSubmit}>
          <h2 className="text-xl font-semibold text-center mb-2">
            {HEADINGS[flowType]}
          </h2>
          <p className="text-sm text-gray-600 text-center mb-6">
            We'll add this to your voter-contact total.
          </p>

          <label className="block">
            <span className="block text-sm font-medium text-gray-700 mb-2">
              {LABELS[flowType]}
            </span>
            <input
              type="number"
              min={0}
              step={1}
              required
              autoFocus
              inputMode="numeric"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="0"
              className="w-full h-12 rounded-md border border-gray-300 bg-white px-3 text-base font-opensans focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
          </label>

          <div className="flex justify-end gap-3 mt-6">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" size="md">
              Log and complete
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

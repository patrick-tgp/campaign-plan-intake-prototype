'use client'

// Mirrors gp-webapp/app/dashboard/campaign-plan/components/CampaignPlanTaskItem.tsx
// — checkbox/lock on the left, title + description + meta row in the middle,
// chevron on the right. Locked state shows a Lock icon instead of a checkbox.
// Adds prototype-only sizing pills (hours, cost, voters reached).

import { useState } from 'react'
import { ChevronRight, Lock, Check, DollarSign, Clock, Users } from 'lucide-react'
import { format } from 'date-fns'
import { cn } from '@/styleguide/lib/utils'
import type { CampaignTask } from '@/lib/fixtures'
import { LogTaskModal, isLoggable } from './LogTaskModal'

const TYPE_LABELS: Record<CampaignTask['flowType'], string> = {
  text: 'Texting',
  robocall: 'Robocall',
  doorKnocking: 'Door knocking',
  phoneBanking: 'Phone banking',
  events: 'Event',
  awareness: 'Awareness',
  education: 'Education',
}

export function TaskItem({
  task,
  isPro,
}: {
  task: CampaignTask
  isPro: boolean
}) {
  const [checked, setChecked] = useState(task.completed)
  const [logModalOpen, setLogModalOpen] = useState(false)

  const locked = Boolean(task.proRequired) && !isPro
  const formattedDate = task.date ? format(new Date(task.date), 'MMM d') : ''
  const canLog = isLoggable(task.flowType)

  const handleCheckboxClick = () => {
    if (checked) {
      // Already complete: just uncheck without modal.
      setChecked(false)
      return
    }
    if (canLog) {
      // Open the log modal; only mark complete on submit.
      setLogModalOpen(true)
    } else {
      // Awareness/education etc — just toggle.
      setChecked(true)
    }
  }

  return (
    <div
      data-slot="task-item"
      className="flex w-full items-center font-opensans border-t border-black/10"
    >
      {/* Left rail: checkbox or lock */}
      <div className="flex shrink-0 items-start justify-center self-stretch pb-3 pl-4 pr-3 pt-3.5">
        {locked ? (
          <span title="Pro plan unlocks paid outreach campaigns">
            <Lock
              size={20}
              strokeWidth={1.5}
              className="text-gray-700 ml-3"
            />
          </span>
        ) : (
          <button
            type="button"
            role="checkbox"
            aria-checked={checked}
            onClick={handleCheckboxClick}
            className={cn(
              'size-5 rounded border flex items-center justify-center transition-colors',
              checked
                ? 'bg-primary border-primary'
                : 'bg-white border-gray-400 hover:border-primary',
            )}
          >
            {checked && <Check size={14} className="text-primary-contrast" />}
          </button>
        )}
      </div>

      {/* Body */}
      <div className="flex min-w-0 flex-1 items-center overflow-hidden py-3 pr-4">
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-2">
            <p
              className={cn(
                'min-w-0 flex-1 text-base font-medium line-clamp-1',
                checked && !locked ? 'text-gray-400 line-through' : 'text-gray-900',
              )}
            >
              {task.title}
            </p>
            {!locked && (
              <ChevronRight
                size={18}
                className="shrink-0 text-gray-700 md:opacity-0 transition-opacity group-hover:opacity-100"
              />
            )}
          </div>
          <p className="text-sm text-gray-500 line-clamp-1">
            {task.description}
          </p>
          <div className="flex items-center gap-2 pt-1.5 text-xs text-gray-600 flex-wrap">
            <span>{formattedDate}</span>
            <span>•</span>
            <span>{TYPE_LABELS[task.flowType]}</span>
            {task.assignee && (
              <>
                <span>•</span>
                <span>{task.assignee}</span>
              </>
            )}
            {task.hours != null && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                <Clock size={11} />
                {task.hours} hr{task.hours === 1 ? '' : 's'}
              </span>
            )}
            {task.cost != null && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-secondary-background text-secondary-dark">
                <DollarSign size={11} />
                {task.cost}
              </span>
            )}
            {task.votersReached != null && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-tertiary-background text-tertiary-dark">
                <Users size={11} />
                Goal: {task.votersReached.toLocaleString()} voters
              </span>
            )}
            {task.isIntro && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-success-background text-success-dark font-medium">
                Intro touch
              </span>
            )}
          </div>
        </div>
      </div>

      {canLog && (
        <LogTaskModal
          open={logModalOpen}
          onOpenChange={setLogModalOpen}
          flowType={task.flowType as 'text' | 'robocall' | 'doorKnocking' | 'phoneBanking' | 'events'}
          defaultValue={task.votersReached}
          onSubmit={() => setChecked(true)}
        />
      )}
    </div>
  )
}

'use client'

// Mirrors gp-webapp/app/dashboard/components/tasks/TasksList.tsx +
// WeeklyTaskNavigator — lists tasks for the selected week with prev/next
// week navigation. Tasks are filtered by `week` field on the fixture.
//
// After a weekly check-in, tasks assigned to volunteers no longer on the
// roster are dropped (the candidate's "You" tasks always remain).
import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { format, addDays } from 'date-fns'
import { Card } from './Card'
import { TaskItem } from './TaskItem'
import { tasks, campaign, initialIntake, TODAY } from '@/lib/fixtures'
import { useCheckInPayload } from '@/lib/useCheckInPayload'

const MIN_WEEK = 1
const MAX_WEEK = Math.max(...tasks.map((t) => t.week), 1)

function weekLabel(week: number): string {
  // Week 1 starts on TODAY; subsequent weeks add 7 days each.
  const start = addDays(new Date(TODAY + 'T00:00:00'), (week - 1) * 7)
  const end = addDays(start, 6)
  const startMonth = format(start, 'MMM')
  const endMonth = format(end, 'MMM')
  return startMonth === endMonth
    ? `${startMonth} ${format(start, 'd')}–${format(end, 'd')}`
    : `${format(start, 'MMM d')} – ${format(end, 'MMM d')}`
}

export function TasksSection() {
  const [selectedWeek, setSelectedWeek] = useState(1)
  const { payload } = useCheckInPayload()

  // Build the active volunteer-name set: post-check-in roster if updated,
  // otherwise the original intake roster.
  const activeAssignees = useMemo(() => {
    const roster =
      payload && payload.volChanged && payload.newVolunteers
        ? payload.newVolunteers
        : initialIntake.volunteers
    const names = new Set<string>(['You'])
    for (const v of roster) {
      if (v.name) names.add(v.name)
    }
    return names
  }, [payload])

  const weekTasks = useMemo(
    () =>
      tasks.filter(
        (t) =>
          t.week === selectedWeek &&
          (!t.assignee || activeAssignees.has(t.assignee)),
      ),
    [selectedWeek, activeAssignees],
  )
  const isPro = campaign.isPro ?? false
  const isThisWeek = selectedWeek === 1
  const canGoPrev = selectedWeek > MIN_WEEK
  const canGoNext = selectedWeek < MAX_WEEK

  return (
    <Card className="gap-0 p-0">
      {/* Header: week navigator */}
      <div className="flex items-center gap-3 px-6 py-3 border-b border-gray-200">
        <button
          type="button"
          onClick={() => canGoPrev && setSelectedWeek((w) => w - 1)}
          disabled={!canGoPrev}
          aria-label="Previous week"
          className="size-8 flex items-center justify-center rounded-md border border-gray-300 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ArrowLeft size={16} />
        </button>
        <button
          type="button"
          onClick={() => canGoNext && setSelectedWeek((w) => w + 1)}
          disabled={!canGoNext}
          aria-label="Next week"
          className="size-8 flex items-center justify-center rounded-md border border-gray-300 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ArrowRight size={16} />
        </button>
        <div className="flex flex-col font-opensans">
          <span className="text-base font-semibold">
            {isThisWeek ? 'This week' : weekLabel(selectedWeek)}
          </span>
          {!isThisWeek && (
            <span className="text-xs text-gray-500">Week {selectedWeek}</span>
          )}
        </div>
      </div>

      {/* Tasks list */}
      {weekTasks.length === 0 ? (
        <div className="p-6 text-center text-sm text-gray-500 font-opensans">
          No tasks scheduled for this week.
        </div>
      ) : (
        <ul className="list-none p-0 m-0">
          {weekTasks.map((t) => (
            <li key={t.id}>
              <TaskItem task={t} isPro={isPro} />
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

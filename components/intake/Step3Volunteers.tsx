'use client'

// Step 3 — Named volunteers with hours/day + channel preference.
// PRD §User Stories § Seed Campaign State — "Add named volunteers".
// Each volunteer has: name, channel preference (door-knock | phone-bank | both),
// Mon-Sun hours/day. Add/remove rows.

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { StepFooter } from './StepFooter'
import {
  initialIntake,
  type Volunteer,
  type ChannelPreference,
  type WeeklyHours,
} from '@/lib/fixtures'

const DAYS: Array<{ key: keyof WeeklyHours; short: string }> = [
  { key: 'mon', short: 'M' },
  { key: 'tue', short: 'T' },
  { key: 'wed', short: 'W' },
  { key: 'thu', short: 'T' },
  { key: 'fri', short: 'F' },
  { key: 'sat', short: 'S' },
  { key: 'sun', short: 'S' },
]

const CHANNELS: Array<{ value: ChannelPreference; label: string }> = [
  { value: 'door-knock', label: 'Door-knock only' },
  { value: 'phone-bank', label: 'Phone-bank only' },
  { value: 'both', label: 'Both' },
]

const emptyHours: WeeklyHours = {
  mon: 0,
  tue: 0,
  wed: 0,
  thu: 0,
  fri: 0,
  sat: 0,
  sun: 0,
}

let nextId = 100
const newVolunteer = (): Volunteer => ({
  id: `vol-new-${++nextId}`,
  name: '',
  channel: 'both',
  hoursPerDay: { ...emptyHours },
})

export function Step3Volunteers() {
  const router = useRouter()
  const [volunteers, setVolunteers] = useState<Volunteer[]>(
    initialIntake.volunteers,
  )
  const [loading, setLoading] = useState(false)

  const updateVolunteer = (id: string, patch: Partial<Volunteer>) =>
    setVolunteers((vs) => vs.map((v) => (v.id === id ? { ...v, ...patch } : v)))

  const updateHours = (
    id: string,
    day: keyof WeeklyHours,
    value: number,
  ) =>
    setVolunteers((vs) =>
      vs.map((v) =>
        v.id === id
          ? { ...v, hoursPerDay: { ...v.hoursPerDay, [day]: value } }
          : v,
      ),
    )

  const removeVolunteer = (id: string) =>
    setVolunteers((vs) => vs.filter((v) => v.id !== id))

  const addVolunteer = () =>
    setVolunteers((vs) => [...vs, newVolunteer()])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => router.push('/intake/4'), 250)
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1 className="py-10 text-center text-3xl font-semibold font-opensans">
        Who's helping you, and when?
      </h1>

      <div className="px-2 md:px-6 pb-10 space-y-6">
        <p className="text-base font-opensans text-gray-700">
          Add each volunteer by name, the days and hours they can put in, and
          the work they want to do. We won't assign a phone-bank-only volunteer
          to door-knocking, and vice versa.
        </p>

        <div className="space-y-4">
          {volunteers.map((v) => (
            <div
              key={v.id}
              className="rounded-md border border-gray-300 bg-white p-4 space-y-4"
            >
              <div className="flex items-start gap-3">
                <input
                  type="text"
                  placeholder="Volunteer name"
                  value={v.name}
                  onChange={(e) =>
                    updateVolunteer(v.id, { name: e.target.value })
                  }
                  className="flex-1 h-10 rounded-md border border-gray-300 bg-white px-3 text-sm font-opensans focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
                <button
                  type="button"
                  onClick={() => removeVolunteer(v.id)}
                  className="h-10 w-10 flex items-center justify-center rounded-md text-gray-500 hover:bg-error-background hover:text-error"
                  aria-label="Remove volunteer"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div>
                <label className="block text-xs font-medium font-opensans text-gray-600 mb-2">
                  Channel preference
                </label>
                <div className="flex flex-wrap gap-2">
                  {CHANNELS.map((c) => {
                    const active = v.channel === c.value
                    return (
                      <button
                        type="button"
                        key={c.value}
                        onClick={() =>
                          updateVolunteer(v.id, { channel: c.value })
                        }
                        className={
                          'h-9 px-3 rounded-md border text-sm font-opensans transition-colors ' +
                          (active
                            ? 'bg-primary text-primary-contrast border-primary'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50')
                        }
                      >
                        {c.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium font-opensans text-gray-600 mb-2">
                  Hours per day
                </label>
                <div className="grid grid-cols-7 gap-2">
                  {DAYS.map((day) => (
                    <div key={day.key} className="flex flex-col items-center gap-1">
                      <span className="text-[10px] font-medium font-opensans text-gray-500 uppercase">
                        {day.short}
                      </span>
                      <input
                        type="number"
                        min={0}
                        max={24}
                        step={0.5}
                        value={v.hoursPerDay[day.key]}
                        onChange={(e) =>
                          updateHours(
                            v.id,
                            day.key,
                            Number(e.target.value) || 0,
                          )
                        }
                        className="w-full h-10 rounded-md border border-gray-300 bg-white text-center text-sm font-opensans focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addVolunteer}
          className="w-full h-12 flex items-center justify-center gap-2 rounded-md border border-dashed border-gray-400 text-gray-700 hover:bg-gray-50 font-opensans text-sm"
        >
          <Plus size={16} />
          Add a volunteer
        </button>

        <p className="text-xs text-gray-500 font-opensans italic">
          No volunteers yet? You can skip — door-knock and phone-bank sessions
          will be sized to just your own hours.
        </p>

        <div className="rounded-md bg-secondary-background border border-secondary-light p-4 text-sm font-opensans">
          <p className="font-medium text-gray-900 mb-2">
            How this shapes your plan
          </p>
          <p className="text-gray-700 mb-3">
            Each volunteer's name, hours, and channel preference flow into your
            plan in three ways:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-700">
            <li>
              <strong>Named assignments on tasks</strong> — every door-knock
              and phone-bank session shows who's working it.
            </li>
            <li>
              <strong>Channel-preference filtering</strong> — a door-knock-only
              volunteer never gets a phone-bank task, and vice versa.
            </li>
            <li>
              <strong>Combined weekly capacity</strong> — your hours plus
              theirs set the door-knock and phone-bank totals on each week's
              plan.
            </li>
          </ul>
        </div>

        <StepFooter
          backHref="/intake/2"
          submitLabel="Continue"
          submitLoading={loading}
        />
      </div>
    </form>
  )
}

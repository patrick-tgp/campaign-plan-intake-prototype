'use client'

// Weekly delta check-in as a step-by-step modal hovering over /dashboard.
// 4 steps:
//   1. Per-channel contact progress (always asked) — texts, robocalls, doors,
//      volunteer calls done this week beyond what's already on the plan.
//   2. Has budget changed? Y/N + new value.
//   3. Has availability changed? Y/N + new Mon-Sun hours.
//   4. Has volunteer roster changed? Y/N + interactive add/remove of volunteers
//      (matches the intake Step3Volunteers UI — no baked sample edits).
// Submit on step 4 closes the modal and routes to /review-changes.

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import {
  DollarSign,
  Clock,
  UserPlus,
  Megaphone,
  ArrowLeft,
  Plus,
  Trash2,
} from 'lucide-react'
import { Dialog, DialogContent } from '@/components/ui/Dialog'
import { Button } from '@/components/ui/Button'
import {
  initialIntake,
  sampleCheckIn,
  type WeeklyHours,
  type Volunteer,
  type ChannelPreference,
} from '@/lib/fixtures'
import { saveCheckIn } from '@/lib/checkInStorage'

type YesNo = 'yes' | 'no' | null

const TOTAL_STEPS = 4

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

let nextVolId = 1000
const newBlankVolunteer = (): Volunteer => ({
  id: `vol-checkin-${++nextVolId}`,
  name: '',
  channel: 'both',
  hoursPerDay: { ...emptyHours },
})

function YesNoToggle({
  value,
  onChange,
}: {
  value: YesNo
  onChange: (v: YesNo) => void
}) {
  return (
    <div className="flex gap-2">
      {(['yes', 'no'] as const).map((opt) => {
        const active = value === opt
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={
              'h-10 px-5 rounded-md border text-sm font-medium font-opensans transition-colors capitalize ' +
              (active
                ? 'bg-primary text-primary-contrast border-primary'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50')
            }
          >
            {opt}
          </button>
        )
      })}
    </div>
  )
}

function StepHeader({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="flex items-start gap-4 mb-6">
      <div className="size-11 shrink-0 rounded-md bg-primary-background flex items-center justify-center text-primary mt-0.5">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xl font-semibold font-opensans text-gray-900">
          {title}
        </div>
        <div className="text-sm text-gray-600 font-opensans mt-1">
          {description}
        </div>
      </div>
    </div>
  )
}

export function CheckInModal({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const router = useRouter()
  const [step, setStep] = useState(1)

  // Step 1 — per-channel contact progress
  const [textsSent, setTextsSent] = useState<string>('0')
  const [robocallsDialed, setRobocallsDialed] = useState<string>('0')
  const [doorsKnocked, setDoorsKnocked] = useState<string>(
    String(sampleCheckIn.newProgressByChannel?.doorsKnocked ?? 0),
  )
  const [volunteerCalls, setVolunteerCalls] = useState<string>(
    String(sampleCheckIn.newProgressByChannel?.volunteerCalls ?? 0),
  )

  // Step 2 — budget
  const [budgetChanged, setBudgetChanged] = useState<YesNo>(
    sampleCheckIn.budgetChanged ? 'yes' : null,
  )
  const [newBudget, setNewBudget] = useState<string>(
    String(sampleCheckIn.newBudget ?? initialIntake.availableBudget),
  )

  // Step 3 — availability
  const [availChanged, setAvailChanged] = useState<YesNo>(
    sampleCheckIn.availabilityChanged ? 'yes' : null,
  )
  const [newHours, setNewHours] = useState<WeeklyHours>(
    initialIntake.candidateHours,
  )

  // Step 4 — volunteers (interactive add/remove)
  const [volChanged, setVolChanged] = useState<YesNo>(
    sampleCheckIn.volunteersChanged ? 'yes' : null,
  )
  const [volunteers, setVolunteers] = useState<Volunteer[]>(
    initialIntake.volunteers.map((v) => ({
      ...v,
      hoursPerDay: { ...v.hoursPerDay },
    })),
  )

  const updateVolunteer = (id: string, patch: Partial<Volunteer>) =>
    setVolunteers((vs) => vs.map((v) => (v.id === id ? { ...v, ...patch } : v)))

  const updateVolunteerHours = (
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
    setVolunteers((vs) => [...vs, newBlankVolunteer()])

  const canContinue = (() => {
    if (step === 1) return true
    if (step === 2) return budgetChanged !== null
    if (step === 3) return availChanged !== null
    if (step === 4) return volChanged !== null
    return true
  })()

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep((s) => s + 1)
      return
    }
    // Final step: persist the entered payload so /review-changes can render
    // a diff that reflects what the user actually entered.
    saveCheckIn({
      perChannel: {
        textsSent: parseInt(textsSent || '0', 10),
        robocallsDialed: parseInt(robocallsDialed || '0', 10),
        doorsKnocked: parseInt(doorsKnocked || '0', 10),
        volunteerCalls: parseInt(volunteerCalls || '0', 10),
      },
      budgetChanged: budgetChanged === 'yes',
      newBudget:
        budgetChanged === 'yes' ? parseInt(newBudget || '0', 10) : null,
      availChanged: availChanged === 'yes',
      newHours: availChanged === 'yes' ? newHours : null,
      volChanged: volChanged === 'yes',
      newVolunteers: volChanged === 'yes' ? volunteers : null,
      submittedAt: new Date().toISOString(),
    })
    onOpenChange(false)
    router.push('/review-changes')
  }

  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1)
  }

  const progressPct = (step / TOTAL_STEPS) * 100

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o)
        if (!o) setStep(1)
      }}
    >
      <DialogContent
        title="Weekly check-in"
        className="max-w-xl p-0 overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-200">
          <div className="flex items-baseline justify-between mb-3">
            <div className="text-base font-semibold font-opensans">
              Weekly check-in
            </div>
            <div className="text-xs font-opensans text-gray-500">
              Step {step} of {TOTAL_STEPS}
            </div>
          </div>
          <div
            className="h-1 rounded-full bg-gray-200 overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-6 max-h-[70vh] overflow-y-auto">
          {step === 1 && (
            <div>
              <StepHeader
                icon={<Megaphone size={20} />}
                title="What voter contact did you do this week?"
                description="Tasks you marked complete on your plan are already counted. Add here any extra contact you made on your own — broken out by channel."
              />
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-xs font-medium font-opensans text-gray-600">
                    Texts sent
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={textsSent}
                    onChange={(e) => setTextsSent(e.target.value)}
                    className="mt-1 w-full h-10 rounded-md border border-gray-300 bg-white px-3 text-sm font-opensans focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium font-opensans text-gray-600">
                    Robocalls dialed
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={robocallsDialed}
                    onChange={(e) => setRobocallsDialed(e.target.value)}
                    className="mt-1 w-full h-10 rounded-md border border-gray-300 bg-white px-3 text-sm font-opensans focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium font-opensans text-gray-600">
                    Doors knocked
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={doorsKnocked}
                    onChange={(e) => setDoorsKnocked(e.target.value)}
                    className="mt-1 w-full h-10 rounded-md border border-gray-300 bg-white px-3 text-sm font-opensans focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium font-opensans text-gray-600">
                    Volunteer calls
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={volunteerCalls}
                    onChange={(e) => setVolunteerCalls(e.target.value)}
                    className="mt-1 w-full h-10 rounded-md border border-gray-300 bg-white px-3 text-sm font-opensans focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </label>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <StepHeader
                icon={<DollarSign size={20} />}
                title="Has your budget changed since last week?"
                description="Cash on hand right now — not pledged or projected."
              />
              <YesNoToggle value={budgetChanged} onChange={setBudgetChanged} />
              {budgetChanged === 'yes' && (
                <label className="block mt-6">
                  <span className="block text-sm font-medium text-gray-700 mb-2 font-opensans">
                    What's your current available budget?
                  </span>
                  <div className="relative max-w-xs">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <DollarSign size={16} className="text-gray-400" />
                    </div>
                    <input
                      type="number"
                      min={0}
                      value={newBudget}
                      onChange={(e) => setNewBudget(e.target.value)}
                      className="w-full h-11 rounded-md border border-gray-300 bg-white pl-9 pr-3 text-base font-opensans focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>
                </label>
              )}
            </div>
          )}

          {step === 3 && (
            <div>
              <StepHeader
                icon={<Clock size={20} />}
                title="Has your availability changed since last week?"
                description="Hours per day you can put into the campaign, Monday through Sunday."
              />
              <YesNoToggle value={availChanged} onChange={setAvailChanged} />
              {availChanged === 'yes' && (
                <div className="mt-6">
                  <span className="block text-sm font-medium text-gray-700 mb-2 font-opensans">
                    Updated hours per day
                  </span>
                  <div className="grid grid-cols-7 gap-2">
                    {DAYS.map((d) => (
                      <div
                        key={d.key}
                        className="flex flex-col items-center gap-1"
                      >
                        <span className="text-[10px] font-medium font-opensans text-gray-500 uppercase">
                          {d.short}
                        </span>
                        <input
                          type="number"
                          min={0}
                          max={24}
                          step={0.5}
                          value={newHours[d.key]}
                          onChange={(e) =>
                            setNewHours((h) => ({
                              ...h,
                              [d.key]: Number(e.target.value) || 0,
                            }))
                          }
                          className="w-full h-10 rounded-md border border-gray-300 bg-white text-center text-sm font-opensans focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div>
              <StepHeader
                icon={<UserPlus size={20} />}
                title="Has your volunteer roster changed since last week?"
                description="Anyone joined or dropped, or shifted their hours and channel preference?"
              />
              <YesNoToggle value={volChanged} onChange={setVolChanged} />
              {volChanged === 'yes' && (
                <div className="mt-6 space-y-4">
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
                            <div
                              key={day.key}
                              className="flex flex-col items-center gap-1"
                            >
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
                                  updateVolunteerHours(
                                    v.id,
                                    day.key,
                                    Number(e.target.value) || 0,
                                  )
                                }
                                className="w-full h-9 rounded-md border border-gray-300 bg-white text-center text-sm font-opensans focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={addVolunteer}
                    className="w-full h-11 flex items-center justify-center gap-2 rounded-md border border-dashed border-gray-400 text-gray-700 hover:bg-gray-50 font-opensans text-sm"
                  >
                    <Plus size={16} />
                    Add a volunteer
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 flex items-center justify-between bg-gray-50">
          {step > 1 ? (
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handleBack}
            >
              <ArrowLeft size={16} className="mr-2" />
              Back
            </Button>
          ) : (
            <div aria-hidden />
          )}
          <Button
            type="button"
            size="md"
            onClick={handleNext}
            disabled={!canContinue}
          >
            {step === TOTAL_STEPS ? 'Submit check-in' : 'Continue'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

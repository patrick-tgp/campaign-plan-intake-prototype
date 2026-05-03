// Throwaway prototype state hand-off between the check-in modal and the
// review-changes page. localStorage is fine here — no real users, no real
// data. The review page reads this on mount and falls back to fixture data
// if nothing's been saved (so direct-link demos still render).

import type { Volunteer, WeeklyHours } from './fixtures'

export type CheckInPayload = {
  perChannel: {
    textsSent: number
    robocallsDialed: number
    doorsKnocked: number
    volunteerCalls: number
  }
  budgetChanged: boolean
  newBudget: number | null
  availChanged: boolean
  newHours: WeeklyHours | null
  volChanged: boolean
  newVolunteers: Volunteer[] | null
  submittedAt: string
}

const KEY = 'campaign-check-in-payload'

export function saveCheckIn(payload: CheckInPayload): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(KEY, JSON.stringify(payload))
  } catch {
    // Quota exceeded / disabled — silently no-op for the prototype.
  }
}

export function loadCheckIn(): CheckInPayload | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as CheckInPayload) : null
  } catch {
    return null
  }
}

export function clearCheckIn(): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(KEY)
  } catch {}
}

// Helper: total weekly hours across a Mon-Sun map.
export function totalWeeklyHours(h: WeeklyHours): number {
  return h.mon + h.tue + h.wed + h.thu + h.fri + h.sat + h.sun
}

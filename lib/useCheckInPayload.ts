'use client'

// Hook that reads the most recent saved check-in payload from localStorage.
// SSR-safe: returns null before hydration, then upgrades after mount.
import { useEffect, useState } from 'react'
import { loadCheckIn, type CheckInPayload } from './checkInStorage'

export function useCheckInPayload(): {
  payload: CheckInPayload | null
  hydrated: boolean
} {
  const [payload, setPayload] = useState<CheckInPayload | null>(null)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setPayload(loadCheckIn())
    setHydrated(true)
  }, [])

  return { payload, hydrated }
}

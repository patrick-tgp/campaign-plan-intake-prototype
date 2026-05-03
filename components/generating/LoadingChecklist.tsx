'use client'

// Mirrors gp-webapp/app/shared/utils/LoadingChecklist.tsx — items auto-advance
// pending → loading → complete on a 2000ms interval. When all complete, calls
// onComplete. Icons mapped to lucide equivalents (Hourglass, Loader2, Check).
import { useEffect, useState } from 'react'
import { Hourglass, Loader2, Check } from 'lucide-react'

export type Status = 'pending' | 'loading' | 'complete'
export type LoadingItem = { label: string; status: Status }

const LOADING_DELAY = 1500 // slightly faster than production for the demo

export function LoadingChecklist({
  items,
  onComplete,
}: {
  items: LoadingItem[]
  onComplete?: () => void
}) {
  const [state, setState] = useState<LoadingItem[]>(items)

  useEffect(() => {
    const timer = setInterval(() => {
      setState((prev) => {
        const i = prev.findIndex((it) => it.status === 'loading')
        if (i === -1) {
          clearInterval(timer)
          return prev
        }
        const next = [...prev]
        next[i] = { ...next[i]!, status: 'complete' }
        if (i + 1 < next.length) {
          next[i + 1] = { ...next[i + 1]!, status: 'loading' }
        }
        return next
      })
    }, LOADING_DELAY)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (
      state.length > 0 &&
      state.every((it) => it.status === 'complete') &&
      onComplete
    ) {
      onComplete()
    }
  }, [state, onComplete])

  return (
    <div className="flex flex-col gap-4 mt-5 w-full ml-1">
      {state.map((it, idx) => (
        <div key={idx} className="flex items-center gap-3">
          <div className="w-5 h-5 flex items-center justify-center shrink-0">
            {it.status === 'pending' && (
              <Hourglass className="text-gray-400" size={14} />
            )}
            {it.status === 'loading' && (
              <Loader2
                className="text-info animate-spin"
                size={20}
                aria-label="Loading"
              />
            )}
            {it.status === 'complete' && (
              <Check className="text-success" size={18} />
            )}
          </div>
          <span
            className={
              'text-base font-opensans ' +
              (it.status === 'complete'
                ? 'text-gray-900'
                : it.status === 'loading'
                  ? 'text-gray-900'
                  : 'text-gray-500')
            }
          >
            {it.label}
          </span>
        </div>
      ))}
    </div>
  )
}

'use client'

// Plan generation animation screen.
// Mirrors gp-webapp/app/dashboard/components/campaignManager/LoadingState.tsx
// (Card + CardHeader + CardTitle + LoadingChecklist) — production renders this
// inline inside CampaignManager while the SSE stream produces tasks. The
// prototype simulates the stream with a 1.5s-per-step animation.

import { useRouter } from 'next/navigation'
import { useCallback } from 'react'
import { DashboardChrome } from '@/components/chrome/DashboardChrome'
import { LoadingChecklist } from '@/components/generating/LoadingChecklist'
import { loadingChecklistItems } from '@/lib/fixtures'

export default function GeneratingPage() {
  const router = useRouter()

  const handleComplete = useCallback(() => {
    // Small final pause so the user sees all checks land before redirect.
    setTimeout(() => router.push('/dashboard'), 800)
  }, [router])

  return (
    <DashboardChrome contentClassName="!p-0">
      <div className="mx-auto w-full max-w-160 flex flex-col gap-6 px-4 py-8 md:px-0">
        {/* Mirrors HeaderSection look — kept to make the screen feel embedded
            in the dashboard, not a standalone takeover. */}
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-semibold font-opensans">Hi Georgia</h1>
          <div className="text-sm font-opensans text-gray-700">
            26 weeks until your General Election
          </div>
        </div>

        {/* The loading card — mirrors LoadingState.tsx */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6 pb-0 font-opensans">
            <h2 className="text-lg font-semibold">
              Preparing your campaign plan...
            </h2>
          </div>
          <div className="p-6 pt-0">
            <LoadingChecklist
              items={loadingChecklistItems}
              onComplete={handleComplete}
            />
          </div>
        </div>
      </div>
    </DashboardChrome>
  )
}

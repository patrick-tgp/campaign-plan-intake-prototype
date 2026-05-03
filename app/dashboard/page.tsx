// AI campaign plan view (the production /dashboard view when the
// `ai-campaign-manager` flag is on). Mirrors
// gp-webapp/app/dashboard/components/campaignManager/CampaignManager.tsx
// composition: HeaderSection + ProgressSection + TasksList — with a new
// FundraisingVerdictSection inserted between Progress and Tasks to surface
// PRD §User Flow Output 2 directly on the plan view.
import { DashboardChrome } from '@/components/chrome/DashboardChrome'
import { HeaderSection } from '@/components/plan/HeaderSection'
import { ProgressSection } from '@/components/plan/ProgressSection'
import { FundraisingVerdictSection } from '@/components/plan/FundraisingVerdictSection'
import { TasksSection } from '@/components/plan/TasksSection'
import { CheckInLauncher } from '@/components/checkin/CheckInLauncher'
import { PlanRebalanceLauncher } from '@/components/plan/PlanRebalancedModal'
import { fundraisingTarget } from '@/lib/fixtures'
import Link from 'next/link'

export default function DashboardPage() {
  return (
    <DashboardChrome contentClassName="!p-0">
      <PlanRebalanceLauncher />
      <div className="mx-auto w-full max-w-160 flex flex-col gap-6 px-4 py-8 md:px-0">
        <HeaderSection weeksUntilElection={fundraisingTarget.weeksRemaining} />
        <ProgressSection />
        <FundraisingVerdictSection />
        <TasksSection />

        {/* Demo affordances — not in production */}
        <div className="rounded-md border border-dashed border-gray-300 bg-white/60 p-4 text-sm font-opensans text-gray-700 flex flex-wrap items-center gap-3">
          <span className="font-medium">Demo nav:</span>
          <CheckInLauncher className="text-info hover:underline bg-transparent border-0 p-0 cursor-pointer font-opensans">
            Run weekly check-in
          </CheckInLauncher>
          <span aria-hidden>·</span>
          <Link href="/intake/1" className="text-info hover:underline">
            Restart intake
          </Link>
        </div>
      </div>
    </DashboardChrome>
  )
}

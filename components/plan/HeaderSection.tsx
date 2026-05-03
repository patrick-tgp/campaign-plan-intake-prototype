// Mirrors gp-webapp/app/dashboard/components/campaignManager/HeaderSection.tsx
import { user } from '@/lib/fixtures'

export function HeaderSection({ weeksUntilElection }: { weeksUntilElection: number }) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-3xl font-semibold font-opensans">
        Hi {user.firstName}
      </h1>
      <div className="text-sm font-opensans text-gray-700">
        {weeksUntilElection} weeks until your General Election
      </div>
    </div>
  )
}

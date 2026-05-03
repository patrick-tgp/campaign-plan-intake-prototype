import Link from 'next/link'
import { DashboardChrome } from '@/components/chrome/DashboardChrome'

export default function Home() {
  return (
    <DashboardChrome>
      <div className="mx-auto w-full max-w-160 flex flex-col gap-6 px-4 py-8 md:px-0">
        <div>
          <h1 className="text-3xl font-semibold font-opensans">
            Campaign Plan Intake — Prototype
          </h1>
          <p className="text-sm text-gray-600 font-opensans mt-1">
            Throwaway demo build. Use the links below to walk the flow.
          </p>
        </div>
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h2 className="text-lg font-semibold font-opensans mb-3">Screens</h2>
          <ul className="space-y-2 text-sm font-opensans list-none p-0 m-0">
            <li>
              <Link className="text-info hover:underline" href="/intake">
                1. Post-onboarding intake wizard
              </Link>
            </li>
            <li>
              <Link className="text-info hover:underline" href="/generating">
                2. Plan generation animation
              </Link>
            </li>
            <li>
              <Link className="text-info hover:underline" href="/dashboard">
                3. AI campaign plan (fundraising + channel mix surfaced)
              </Link>
            </li>
            <li className="text-gray-700">
              4. Weekly delta check-in — opens as a modal from the
              <Link className="text-info hover:underline mx-1" href="/dashboard">
                /dashboard
              </Link>
              demo nav
            </li>
            <li className="text-gray-700">
              5. Reweighting review-changes diff — lands automatically after
              the check-in modal submits
            </li>
          </ul>
        </div>
      </div>
    </DashboardChrome>
  )
}

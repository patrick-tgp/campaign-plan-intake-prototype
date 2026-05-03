import { DashboardChrome } from '@/components/chrome/DashboardChrome'
import { ReviewChanges } from '@/components/review/ReviewChanges'

export default function ReviewChangesPage() {
  return (
    <DashboardChrome contentClassName="!p-0">
      <div className="mx-auto w-full max-w-160 flex flex-col gap-6 px-4 py-8 md:px-0">
        <ReviewChanges />
      </div>
    </DashboardChrome>
  )
}

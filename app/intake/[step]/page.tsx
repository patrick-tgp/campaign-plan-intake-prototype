import { notFound } from 'next/navigation'
import { IntakeShell, TOTAL_INTAKE_STEPS } from '@/components/intake/IntakeShell'
import { Step1Budget } from '@/components/intake/Step1Budget'
import { Step2Hours } from '@/components/intake/Step2Hours'
import { Step3Volunteers } from '@/components/intake/Step3Volunteers'
import { Step4Progress } from '@/components/intake/Step4Progress'
import { Step5Intro } from '@/components/intake/Step5Intro'
import { Step6Confirm } from '@/components/intake/Step6Confirm'

export default async function IntakeStepPage({
  params,
}: {
  params: Promise<{ step: string }>
}) {
  const { step: rawStep } = await params
  const step = Number(rawStep)
  if (!Number.isFinite(step) || step < 1 || step > TOTAL_INTAKE_STEPS) {
    notFound()
  }

  return (
    <IntakeShell step={step}>
      {step === 1 && <Step1Budget />}
      {step === 2 && <Step2Hours />}
      {step === 3 && <Step3Volunteers />}
      {step === 4 && <Step4Progress />}
      {step === 5 && <Step5Intro />}
      {step === 6 && <Step6Confirm />}
    </IntakeShell>
  )
}

import { redirect } from 'next/navigation'

export default function Home() {
  // Demo entry point — drop the user straight into the start of the flow.
  redirect('/intake/1')
}

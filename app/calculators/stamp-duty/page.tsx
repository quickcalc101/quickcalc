import type { Metadata } from 'next'
import StampDutyClient from './StampDutyClient'

export const metadata: Metadata = {
  title: 'UK Stamp Duty Calculator (SDLT) 2024',
  description: 'Calculate stamp duty land tax for property purchases in England. Updated for 2024.',
}

export default function StampDutyPage() {
  return <StampDutyClient />
}

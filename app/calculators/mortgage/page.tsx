import type { Metadata } from 'next'
import MortgageClient from './MortgageClient'

export const metadata: Metadata = {
  title: 'UK Mortgage Repayment Calculator',
  description: 'Calculate your monthly mortgage payments and total interest for UK property purchases.',
}

export default function MortgagePage() {
  return <MortgageClient />
}

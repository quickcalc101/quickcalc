import type { Metadata } from 'next'
import TakeHomePayClient from './TakeHomePayClient'

export const metadata: Metadata = {
  title: 'UK Take-Home Pay Calculator 2024/25',
  description: 'Calculate your net salary after income tax and National Insurance for the 2024/25 tax year.',
}

export default function TakeHomePayPage() {
  return <TakeHomePayClient />
}

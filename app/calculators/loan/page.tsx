import type { Metadata } from "next"
import LoanClient from "./LoanClient"
export const metadata: Metadata = {
  title: "UK Loan Repayment Calculator",
  description: "Calculate monthly repayments and total interest on any UK personal loan.",
}
export default function Page() { return <LoanClient /> }

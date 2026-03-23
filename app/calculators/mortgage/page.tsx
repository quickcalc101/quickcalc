import type { Metadata } from "next"
import MortgageClient from "./MortgageClient"
export const metadata: Metadata = {
  title: "UK Mortgage Repayment Calculator",
  description: "Calculate monthly mortgage repayments and total interest for a UK repayment mortgage.",
}
export default function Page() { return <MortgageClient /> }

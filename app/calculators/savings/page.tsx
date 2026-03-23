import type { Metadata } from "next"
import SavingsClient from "./SavingsClient"
export const metadata: Metadata = {
  title: "UK Savings & ISA Calculator",
  description: "Calculate how your savings grow with compound interest. Works for ISAs and savings accounts.",
}
export default function Page() { return <SavingsClient /> }

import type { Metadata } from "next"
import StampDutyClient from "./StampDutyClient"
export const metadata: Metadata = {
  title: "UK Stamp Duty Calculator (SDLT) 2024",
  description: "Calculate stamp duty land tax on property purchases in England. Updated for 2024.",
}
export default function Page() { return <StampDutyClient /> }

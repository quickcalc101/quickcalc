"use client"
import { useState } from "react"
import CalculatorLayout from "@/components/CalculatorLayout"
import { gbp, Field, SelectField, CalcButton, BigResult, Divider, ResultRow } from "@/components/CalcUI"

const ACCENT = "#10b981"

function run(salary: number, pension: number) {
  const pa = salary > 100000 ? Math.max(0, 12570 - Math.floor((salary - 100000) / 2)) : 12570
  const pensionAmt = (pension / 100) * salary
  const taxable = Math.max(0, salary - pensionAmt)
  let tax = 0
  if (taxable > pa) {
    tax += Math.min(taxable - pa, 50270 - pa) * 0.2
    if (taxable > 50270) tax += Math.min(taxable - 50270, 75140) * 0.4
    if (taxable > 125140) tax += (taxable - 125140) * 0.45
  }
  let ni = 0
  if (salary > 12570) {
    ni += Math.min(salary - 12570, 37700) * 0.08
    if (salary > 50270) ni += (salary - 50270) * 0.02
  }
  const net = salary - tax - ni - pensionAmt
  return { net, tax, ni, pensionAmt, monthly: net / 12, weekly: net / 52 }
}

export default function TakeHomePayClient() {
  const [salary,  setSalary]  = useState("")
  const [pension, setPension] = useState("0")
  const [res, setRes] = useState<ReturnType<typeof run> | null>(null)

  return (
    <CalculatorLayout
      title="Take-Home Pay Calculator"
      description="Find your net salary after Income Tax and National Insurance. Updated for 2024/25."
      accent={ACCENT}
      result={res ? (
        <>
          <BigResult label="Annual Take-Home" value={gbp(res.net)} sub={gbp(res.monthly) + "/month  ·  " + gbp(res.weekly) + "/week"} color={ACCENT} />
          <Divider />
          <ResultRow label="Gross Salary"        value={gbp(parseFloat(salary))} />
          <ResultRow label="Income Tax"          value={"−" + gbp(res.tax)}       red />
          <ResultRow label="National Insurance"  value={"−" + gbp(res.ni)}        red />
          {res.pensionAmt > 0 && <ResultRow label="Pension" value={"−" + gbp(res.pensionAmt)} red />}
        </>
      ) : undefined}
      explainer={
        <>
          <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, marginBottom: "0.5rem" }}>How is take-home pay calculated?</h3>
          <p>Your gross salary minus Income Tax, National Insurance, and any pension contributions. The personal allowance for 2024/25 is £12,570. Tax rates are 20% (basic), 40% (higher, above £50,270), and 45% (additional, above £125,140). NI is 8% between £12,570–£50,270 and 2% above that.</p>
        </>
      }
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <Field label="Annual Gross Salary (£)" value={salary}  onChange={setSalary}  placeholder="e.g. 35000" accent={ACCENT} />
        <Field label="Pension Contribution (%)"    value={pension} onChange={setPension} placeholder="e.g. 5"     accent={ACCENT} />
        <CalcButton label="Calculate Take-Home Pay" color={ACCENT} onClick={() => {
          const s = parseFloat(salary)
          if (s > 0) setRes(run(s, parseFloat(pension) || 0))
        }} />
      </div>
    </CalculatorLayout>
  )
}

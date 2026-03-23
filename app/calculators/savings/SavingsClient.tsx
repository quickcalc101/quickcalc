"use client"
import { useState } from "react"
import CalculatorLayout from "@/components/CalculatorLayout"
import { gbp, Field, SelectField, CalcButton, BigResult, Divider, ResultRow } from "@/components/CalcUI"

const ACCENT = "#ec4899"

function run(initial: number, monthly: number, rate: number, years: number) {
  const r = rate / 100 / 12
  const n = years * 12
  const futureInitial  = initial * Math.pow(1+r, n)
  const futureMonthly  = r === 0 ? monthly * n : monthly * ((Math.pow(1+r,n)-1) / r)
  const total = futureInitial + futureMonthly
  const contributed = initial + (monthly * n)
  return { total, contributed, interest: total - contributed }
}

const yearOpts = [1,2,3,5,10,15,20,25,30].map(y => ({ value: String(y), label: y + (y===1?" year":" years") }))

export default function SavingsClient() {
  const [initial,  setInitial]  = useState("")
  const [monthly,  setMonthly]  = useState("")
  const [rate,     setRate]     = useState("")
  const [years,    setYears]    = useState("5")
  const [res, setRes] = useState<ReturnType<typeof run> | null>(null)

  return (
    <CalculatorLayout
      title="Savings & ISA Calculator"
      description="See how your savings grow over time with compound interest. Works for ISAs, easy-access and fixed-rate accounts."
      accent={ACCENT}
      result={res ? (
        <>
          <BigResult label="Total Savings" value={gbp(res.total)} color={ACCENT} />
          <Divider />
          <ResultRow label="Total Contributed" value={gbp(res.contributed)} />
          <ResultRow label="Interest Earned"   value={gbp(res.interest)} />
        </>
      ) : undefined}
      explainer={
        <>
          <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, marginBottom: "0.5rem" }}>How does compound interest work?</h3>
          <p>Compound interest means you earn interest on your interest, which snowballs significantly over time. The ISA allowance for 2024/25 is £20,000 per year. All growth inside an ISA is completely tax-free, making it one of the most tax-efficient ways to save in the UK.</p>
        </>
      }
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <Field label="Initial Deposit (£)"        value={initial}  onChange={setInitial}  placeholder="e.g. 5000" accent={ACCENT} />
        <Field label="Monthly Contribution (£)"   value={monthly}  onChange={setMonthly}  placeholder="e.g. 200"  accent={ACCENT} />
        <Field label="Annual Interest Rate (%)"        value={rate}     onChange={setRate}     placeholder="e.g. 4.5"  accent={ACCENT} />
        <SelectField label="Savings Period" value={years} onChange={setYears} options={yearOpts} />
        <CalcButton label="Calculate Savings" color={ACCENT} onClick={() => {
          const i = parseFloat(initial)||0, m = parseFloat(monthly)||0, r = parseFloat(rate), y = parseInt(years)
          if (r && y && (i>0||m>0)) setRes(run(i,m,r,y))
        }} />
      </div>
    </CalculatorLayout>
  )
}

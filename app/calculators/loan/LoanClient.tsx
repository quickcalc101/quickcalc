"use client"
import { useState } from "react"
import CalculatorLayout from "@/components/CalculatorLayout"
import { gbp, Field, SelectField, CalcButton, BigResult, Divider, ResultRow } from "@/components/CalcUI"

const ACCENT = "#f59e0b"

function run(amount: number, rate: number, years: number) {
  const r = rate / 100 / 12
  const n = years * 12
  const monthly = r === 0 ? amount / n : (amount * r * Math.pow(1+r,n)) / (Math.pow(1+r,n)-1)
  const total = monthly * n
  return { monthly, total, interest: total - amount }
}

const termOpts = [1,2,3,4,5,6,7,10].map(y => ({ value: String(y), label: y + (y===1?" year":" years") }))

export default function LoanClient() {
  const [amount, setAmount] = useState("")
  const [rate,   setRate]   = useState("")
  const [term,   setTerm]   = useState("5")
  const [res, setRes] = useState<ReturnType<typeof run> | null>(null)

  return (
    <CalculatorLayout
      title="Loan Repayment Calculator"
      description="Work out monthly repayments and total interest on any personal loan or finance agreement."
      accent={ACCENT}
      result={res ? (
        <>
          <BigResult label="Monthly Payment" value={gbp(res.monthly)} color={ACCENT} />
          <Divider />
          <ResultRow label="Loan Amount"    value={gbp(parseFloat(amount))} />
          <ResultRow label="Total Repaid"   value={gbp(res.total)} />
          <ResultRow label="Total Interest" value={gbp(res.interest)} red />
        </>
      ) : undefined}
      explainer={
        <>
          <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, marginBottom: "0.5rem" }}>How is loan repayment calculated?</h3>
          <p>Monthly repayments use the standard amortisation formula. Interest is front-loaded — early payments are mostly interest, later ones mostly capital. A shorter term means higher monthly payments but significantly less total interest. Always compare APRs when choosing a loan.</p>
        </>
      }
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <Field label="Loan Amount (£)"     value={amount} onChange={setAmount} placeholder="e.g. 10000" accent={ACCENT} />
        <Field label="Annual Interest Rate (%)" value={rate}   onChange={setRate}   placeholder="e.g. 6.9"   accent={ACCENT} />
        <SelectField label="Loan Term" value={term} onChange={setTerm} options={termOpts} />
        <CalcButton label="Calculate Loan" color={ACCENT} onClick={() => {
          const a = parseFloat(amount), r = parseFloat(rate), t = parseInt(term)
          if (a && r && t) setRes(run(a, r, t))
        }} />
      </div>
    </CalculatorLayout>
  )
}

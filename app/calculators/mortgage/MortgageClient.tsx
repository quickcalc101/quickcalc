"use client"
import { useState } from "react"
import CalculatorLayout from "@/components/CalculatorLayout"
import { gbp, Field, SelectField, CalcButton, BigResult, Divider, ResultRow } from "@/components/CalcUI"

const ACCENT = "#3b82f6"

function run(price: number, deposit: number, rate: number, years: number) {
  const principal = price - deposit
  const r = rate / 100 / 12
  const n = years * 12
  const monthly = r === 0 ? principal / n : (principal * r * Math.pow(1+r,n)) / (Math.pow(1+r,n)-1)
  const total = monthly * n
  return { monthly, total, interest: total - principal, principal, ltv: (principal / price) * 100 }
}

const termOpts = [10,15,20,25,30,35].map(y => ({ value: String(y), label: y + " years" }))

export default function MortgageClient() {
  const [price,   setPrice]   = useState("")
  const [deposit, setDeposit] = useState("")
  const [rate,    setRate]    = useState("")
  const [term,    setTerm]    = useState("25")
  const [res, setRes] = useState<ReturnType<typeof run> | null>(null)

  return (
    <CalculatorLayout
      title="Mortgage Repayment Calculator"
      description="Calculate monthly repayments and total borrowing cost for a UK repayment mortgage."
      accent={ACCENT}
      result={res ? (
        <>
          <BigResult label="Monthly Repayment" value={gbp(res.monthly)} color={ACCENT} />
          <Divider />
          <ResultRow label="Loan Amount"    value={gbp(res.principal)} />
          <ResultRow label="Total Repaid"   value={gbp(res.total)} />
          <ResultRow label="Total Interest" value={gbp(res.interest)} red />
          <ResultRow label="LTV Ratio"      value={res.ltv.toFixed(1) + "%"} />
        </>
      ) : undefined}
      explainer={
        <>
          <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, marginBottom: "0.5rem" }}>How are repayments calculated?</h3>
          <p>Monthly repayments use the standard amortisation formula, spreading capital and interest over the full term. A lower LTV (bigger deposit) typically unlocks better rates. This calculator assumes a capital repayment mortgage, not interest-only.</p>
        </>
      }
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <Field label="Property Price (£)" value={price}   onChange={setPrice}   placeholder="250000" accent={ACCENT} />
        <Field label="Deposit (£)"        value={deposit} onChange={setDeposit} placeholder="50000"  accent={ACCENT} />
        <Field label="Interest Rate (%)"       value={rate}    onChange={setRate}    placeholder="4.5"    accent={ACCENT} />
        <SelectField label="Mortgage Term" value={term} onChange={setTerm} options={termOpts} />
        <CalcButton label="Calculate Repayments" color={ACCENT} onClick={() => {
          const p = parseFloat(price), d = parseFloat(deposit), r = parseFloat(rate), t = parseInt(term)
          if (p && d && r && t && d < p) setRes(run(p,d,r,t))
        }} />
      </div>
    </CalculatorLayout>
  )
}

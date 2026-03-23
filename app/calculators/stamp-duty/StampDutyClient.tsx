"use client"
import { useState } from "react"
import CalculatorLayout from "@/components/CalculatorLayout"
import { gbp, Field, CalcButton, BigResult, Divider, ResultRow } from "@/components/CalcUI"

const ACCENT = "#8b5cf6"
type Buyer = "first-time" | "home-mover" | "additional"

function run(price: number, buyer: Buyer) {
  const surcharge = buyer === "additional" ? 0.03 : 0
  let tax = 0
  const rows: { label: string; amount: number }[] = []

  if (buyer === "first-time" && price <= 625000) {
    const amt = Math.round(Math.max(0, Math.min(price, 625000) - 425000) * 0.05)
    if (amt > 0) rows.push({ label: "5% on £425k–£625k", amount: amt })
    tax = amt
  } else {
    for (const b of [
      { from: 0,       to: 250000,   rate: 0.00 + surcharge },
      { from: 250000,  to: 925000,   rate: 0.05 + surcharge },
      { from: 925000,  to: 1500000,  rate: 0.10 + surcharge },
      { from: 1500000, to: Infinity, rate: 0.12 + surcharge },
    ]) {
      const slice = Math.max(0, Math.min(price, b.to === Infinity ? price : b.to) - b.from)
      const amt = Math.round(slice * b.rate)
      if (amt > 0) rows.push({ label: (b.rate * 100).toFixed(0) + "% band", amount: amt })
      tax += amt
    }
  }
  return { tax, rows, effective: price > 0 ? ((tax / price) * 100).toFixed(2) : "0" }
}

const buyerOpts: { value: Buyer; label: string }[] = [
  { value: "first-time", label: "First-Time Buyer" },
  { value: "home-mover", label: "Home Mover" },
  { value: "additional", label: "Additional Property / Buy-to-Let" },
]

export default function StampDutyClient() {
  const [price, setPrice] = useState("")
  const [buyer, setBuyer] = useState<Buyer>("first-time")
  const [res, setRes] = useState<ReturnType<typeof run> | null>(null)

  return (
    <CalculatorLayout
      title="Stamp Duty Calculator (SDLT)"
      description="Calculate how much stamp duty land tax you will pay on a property purchase in England."
      accent={ACCENT}
      result={res ? (
        <>
          <BigResult label="Stamp Duty to Pay" value={gbp(res.tax)} sub={"Effective rate: " + res.effective + "%"} color={ACCENT} />
          {res.rows.length > 0 && <><Divider />{res.rows.map((r,i) => <ResultRow key={i} label={r.label} value={gbp(r.amount)} />)}</>}
          {res.tax === 0 && <p style={{ textAlign:"center", color:"#10b981", fontSize:"0.875rem", marginTop:"0.75rem" }}>No stamp duty to pay ✔</p>}
        </>
      ) : undefined}
      explainer={
        <>
          <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, marginBottom: "0.5rem" }}>How is stamp duty calculated?</h3>
          <p>SDLT is charged in bands — you pay each rate only on the portion within that band. First-time buyers pay 0% on the first £425,000 for purchases up to £625,000. Additional properties attract a 3% surcharge on every band.</p>
        </>
      }
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <Field label="Property Price (£)" value={price} onChange={setPrice} placeholder="e.g. 300000" accent={ACCENT} />
        <div>
          <label style={{ display:"block", fontSize:"0.85rem", fontWeight:600, color:"#374151", marginBottom:"0.5rem" }}>Buyer Type</label>
          <div style={{ display:"flex", flexDirection:"column", gap:"0.5rem" }}>
            {buyerOpts.map(o => (
              <label key={o.value} style={{ display:"flex", alignItems:"center", gap:"0.65rem", cursor:"pointer", padding:"0.65rem 0.9rem", borderRadius:"9px", border: buyer===o.value ? "1.5px solid "+ACCENT : "1.5px solid #e5e7eb", background: buyer===o.value ? "#f5f3ff" : "#fff", fontSize:"0.9rem", color:"#374151" }}>
                <input type="radio" name="buyer" value={o.value} checked={buyer===o.value} onChange={() => setBuyer(o.value)} style={{ accentColor: ACCENT }} />
                {o.label}
              </label>
            ))}
          </div>
        </div>
        <CalcButton label="Calculate Stamp Duty" color={ACCENT} onClick={() => {
          const p = parseFloat(price)
          if (p > 0) setRes(run(p, buyer))
        }} />
      </div>
    </CalculatorLayout>
  )
}

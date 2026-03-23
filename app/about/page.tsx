import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About QuickCalc",
  description: "QuickCalc provides free, accurate UK financial calculators. No sign-up, no cost, no nonsense.",
}

const calcs = [
  { label: "Take-Home Pay Calculator", href: "/calculators/take-home-pay", desc: "Net salary after Income Tax and NI for 2024/25.", color: "#10b981" },
  { label: "Mortgage Calculator",      href: "/calculators/mortgage",       desc: "Monthly repayments and total interest.",           color: "#3b82f6" },
  { label: "Stamp Duty Calculator",    href: "/calculators/stamp-duty",     desc: "SDLT on property purchases in England.",           color: "#8b5cf6" },
  { label: "Loan Calculator",          href: "/calculators/loan",           desc: "Monthly payments on any personal loan.",           color: "#f59e0b" },
  { label: "Savings Calculator",       href: "/calculators/savings",        desc: "Compound interest on savings and ISAs.",           color: "#ec4899" },
]

export default function AboutPage() {
  return (
    <div style={{ maxWidth: "760px", margin: "0 auto", padding: "4rem 1.5rem 6rem" }}>

      <div style={{ marginBottom: "3rem" }}>
        <div style={{ display: "inline-flex", background: "#f0b42918", borderRadius: "8px", padding: "0.3rem 0.75rem", marginBottom: "0.75rem" }}>
          <span style={{ color: "#f0b429", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>About</span>
        </div>
        <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 800, color: "#0a0f1e", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "1rem" }}>
          About QuickCalc
        </h1>
        <p style={{ color: "#4b5563", fontSize: "1rem", lineHeight: 1.8 }}>
          QuickCalc is a free collection of UK financial calculators built to give you fast,
          accurate answers to everyday money questions. No sign-up, no premium tier, no hidden costs.
          Just tools that work.
        </p>
      </div>

      <div style={{ background: "#fff", borderRadius: "20px", border: "1px solid #e5e7eb", padding: "2rem", marginBottom: "2rem", boxShadow: "0 2px 16px rgba(10,15,30,0.05)" }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "#0a0f1e", marginBottom: "1rem" }}>What We Offer</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {calcs.map(c => (
            <a key={c.href} href={c.href} style={{ display: "flex", alignItems: "flex-start", gap: "0.9rem", textDecoration: "none" }}>
              <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: c.color, flexShrink: 0, marginTop: "0.35rem" }} />
              <div>
                <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, color: "#0a0f1e", fontSize: "0.95rem", marginBottom: "0.15rem" }}>{c.label}</p>
                <p style={{ color: "#6b7280", fontSize: "0.875rem" }}>{c.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: "20px", border: "1px solid #e5e7eb", padding: "2rem", marginBottom: "2rem", boxShadow: "0 2px 16px rgba(10,15,30,0.05)" }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "#0a0f1e", marginBottom: "1rem" }}>Accuracy & Disclaimer</h2>
        <p style={{ color: "#4b5563", fontSize: "0.95rem", lineHeight: 1.8 }}>
          All calculators are updated to reflect current UK tax rates and thresholds for the 2024/25
          tax year. Results are for guidance only and should not be treated as financial advice.
          Tax rules are complex and individual circumstances vary. Always consult a qualified financial
          adviser or accountant before making financial decisions.
        </p>
      </div>

      <div style={{ background: "#fff", borderRadius: "20px", border: "1px solid #e5e7eb", padding: "2rem", boxShadow: "0 2px 16px rgba(10,15,30,0.05)" }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "#0a0f1e", marginBottom: "1rem" }}>Contact</h2>
        <p style={{ color: "#4b5563", fontSize: "0.95rem", lineHeight: 1.8 }}>
          Have a suggestion, spotted an error, or want to request a new calculator?
          Get in touch at{" "}
          <a href="mailto:hello@quickcalc.co.uk" style={{ color: "#f0b429", fontWeight: 600, textDecoration: "none" }}>
            hello@quickcalc.co.uk
          </a>
        </p>
      </div>

    </div>
  )
}

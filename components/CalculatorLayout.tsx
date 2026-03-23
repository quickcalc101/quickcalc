import AdUnit from "./AdUnit"

const sidebarCalcs = [
  { label: "Take-Home Pay", href: "/calculators/take-home-pay", color: "#10b981" },
  { label: "Mortgage",      href: "/calculators/mortgage",       color: "#3b82f6" },
  { label: "Stamp Duty",    href: "/calculators/stamp-duty",     color: "#8b5cf6" },
  { label: "Loan",          href: "/calculators/loan",           color: "#f59e0b" },
  { label: "Savings",       href: "/calculators/savings",        color: "#ec4899" },
]

interface Props {
  title: string
  description: string
  accent: string
  children: React.ReactNode
  result?: React.ReactNode
  explainer: React.ReactNode
}

export default function CalculatorLayout({ title, description, accent, children, result, explainer }: Props) {
  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "3rem 1.5rem 5rem" }}>

      <div style={{ marginBottom: "2rem" }}>
        <div style={{ display: "inline-flex", alignItems: "center", background: accent + "18", borderRadius: "8px", padding: "0.3rem 0.75rem", marginBottom: "0.75rem" }}>
          <span style={{ color: accent, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Free Calculator</span>
        </div>
        <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.75rem, 4vw, 2.4rem)", fontWeight: 800, color: "#0a0f1e", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "0.5rem" }}>{title}</h1>
        <p style={{ color: "#6b7280", fontSize: "0.975rem" }}>{description}</p>
      </div>

      <div style={{ display: "flex", gap: "2rem", alignItems: "flex-start", flexWrap: "wrap" }}>

        <div style={{ flex: "1 1 540px", minWidth: 0, display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div style={{ background: "#fff", borderRadius: "20px", border: "1px solid #e5e7eb", padding: "2rem", boxShadow: "0 2px 16px rgba(10,15,30,0.05)" }}>
            {children}
          </div>

          {result && (
            <div style={{ background: "#0a0f1e", borderRadius: "20px", padding: "2rem", boxShadow: "0 4px 24px rgba(10,15,30,0.15)" }}>
              {result}
            </div>
          )}

          <AdUnit slot="leaderboard" />

          <div style={{ background: "#fff", borderRadius: "16px", border: "1px solid #e5e7eb", padding: "1.5rem", fontSize: "0.9rem", color: "#4b5563", lineHeight: 1.75 }}>
            {explainer}
          </div>
        </div>

        <div style={{ width: "260px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <AdUnit slot="sidebar" />
          <div style={{ background: "#fff", borderRadius: "16px", border: "1px solid #e5e7eb", padding: "1.25rem" }}>
            <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.875rem", color: "#0a0f1e", marginBottom: "0.75rem" }}>Other Calculators</p>
            {sidebarCalcs.map(l => (
              <a key={l.href} href={l.href} className="sidebar-link">
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: l.color, flexShrink: 0 }} />
                <span style={{ fontSize: "0.875rem", color: "#374151", fontWeight: 500 }}>{l.label}</span>
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
}

const calcs = [
  { label: "Take-Home Pay", href: "/calculators/take-home-pay", color: "#10b981" },
  { label: "Mortgage",      href: "/calculators/mortgage",       color: "#3b82f6" },
  { label: "Stamp Duty",    href: "/calculators/stamp-duty",     color: "#8b5cf6" },
  { label: "Loan",          href: "/calculators/loan",           color: "#f59e0b" },
  { label: "Savings",       href: "/calculators/savings",        color: "#ec4899" },
]

export default function NotFound() {
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "6rem 1.5rem", textAlign: "center" }}>
      <p style={{ fontFamily: "Syne, sans-serif", fontSize: "5rem", fontWeight: 800, color: "#e5e7eb", lineHeight: 1 }}>404</p>
      <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "1.75rem", fontWeight: 800, color: "#0a0f1e", margin: "1rem 0 0.5rem", letterSpacing: "-0.02em" }}>
        Page not found
      </h1>
      <p style={{ color: "#6b7280", fontSize: "0.975rem", marginBottom: "2.5rem", lineHeight: 1.7 }}>
        The page you are looking for does not exist or has been moved.
        Try one of our free calculators below.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2rem" }}>
        {calcs.map(c => (
          <a key={c.href} href={c.href} style={{
            display: "flex", alignItems: "center", gap: "0.75rem",
            background: "#fff", border: "1px solid #e5e7eb", borderRadius: "12px",
            padding: "0.9rem 1.25rem", textDecoration: "none",
            boxShadow: "0 2px 8px rgba(10,15,30,0.05)",
          }}>
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: c.color, flexShrink: 0 }} />
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, color: "#0a0f1e", fontSize: "0.95rem" }}>{c.label} Calculator</span>
            <span style={{ color: c.color, marginLeft: "auto", fontSize: "0.85rem", fontWeight: 600 }}>→</span>
          </a>
        ))}
      </div>
      <a href="/" style={{ color: "#6b7280", fontSize: "0.875rem", textDecoration: "underline" }}>Back to homepage</a>
    </div>
  )
}

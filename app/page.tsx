import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "QuickCalc — Free UK Financial Calculators",
  description: "Free UK financial calculators. Take-home pay, mortgage, stamp duty, loan and savings. No sign-up needed.",
}

const calcs = [
  { title: "Take-Home Pay",  desc: "Net salary after Income Tax and NI for 2024/25.",    href: "/calculators/take-home-pay", icon: "£",  badge: "Most Popular", color: "#10b981" },
  { title: "Mortgage",       desc: "Monthly repayments and total cost of borrowing.",     href: "/calculators/mortgage",       icon: "⌂",  badge: null,           color: "#3b82f6" },
  { title: "Stamp Duty",     desc: "SDLT on property purchases in England. 2024 rates.",  href: "/calculators/stamp-duty",     icon: "☰",  badge: null,           color: "#8b5cf6" },
  { title: "Loan Repayment", desc: "Monthly payments on any personal loan or finance.",   href: "/calculators/loan",           icon: "↺",  badge: null,           color: "#f59e0b" },
  { title: "Savings & ISA",  desc: "See how your savings grow with compound interest.",   href: "/calculators/savings",        icon: "△",  badge: null,           color: "#ec4899" },
]

export default function HomePage() {
  return (
    <div>
      <div style={{ background: "#0a0f1e", padding: "5rem 1.5rem 7rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% -10%, rgba(240,180,41,0.1) 0%, transparent 60%)", pointerEvents: "none" }} />
        <p style={{ fontFamily: "Syne, sans-serif", color: "#f0b429", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>
          Free · No Sign-Up · Instant Results
        </p>
        <h1 style={{ fontFamily: "Syne, sans-serif", color: "#fff", fontSize: "clamp(2.4rem, 6vw, 3.75rem)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05, margin: "0 auto 1.25rem", maxWidth: "700px" }}>
          UK Financial Calculators.<br />
          <span style={{ color: "#f0b429" }}>Fast &amp; Free.</span>
        </h1>
        <p style={{ color: "#6b7280", fontSize: "1rem", maxWidth: "460px", margin: "0 auto", lineHeight: 1.75 }}>
          Accurate results for everyday UK money decisions. No accounts, no faff, no hidden costs.
        </p>
      </div>

      <div style={{ maxWidth: "1100px", margin: "-3.5rem auto 5rem", padding: "0 1.5rem", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "1.25rem" }}>
        {calcs.map(c => (
          <a key={c.href} href={c.href} className="calc-card">
            {c.badge && (
              <span style={{ position: "absolute", top: "1.25rem", right: "1.25rem", background: "#fef3c7", color: "#92400e", fontSize: "0.65rem", fontWeight: 700, padding: "0.2rem 0.6rem", borderRadius: "999px", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                {c.badge}
              </span>
            )}
            <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: c.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.25rem", color: c.color, marginBottom: "1rem" }}>
              {c.icon}
            </div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "#0a0f1e", marginBottom: "0.35rem" }}>{c.title}</h2>
            <p style={{ color: "#6b7280", fontSize: "0.875rem", lineHeight: 1.65, marginBottom: "1.25rem" }}>{c.desc}</p>
            <span style={{ color: c.color, fontSize: "0.85rem", fontWeight: 600 }}>Calculate →</span>
          </a>
        ))}
      </div>

      <div style={{ background: "#0a0f1e", padding: "4rem 1.5rem", textAlign: "center" }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", color: "#fff", fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.75rem", letterSpacing: "-0.02em" }}>100% Free. Always.</h2>
        <p style={{ color: "#4b5563", fontSize: "0.95rem", maxWidth: "380px", margin: "0 auto", lineHeight: 1.7 }}>No premium plan, no sign-up. Just fast, accurate UK financial calculators.</p>
      </div>
    </div>
  )
}

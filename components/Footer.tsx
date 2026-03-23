const calcLinks = [
  { label: "Take-Home Pay", href: "/calculators/take-home-pay" },
  { label: "Mortgage",      href: "/calculators/mortgage" },
  { label: "Stamp Duty",    href: "/calculators/stamp-duty" },
  { label: "Loan",          href: "/calculators/loan" },
  { label: "Savings",       href: "/calculators/savings" },
]

const legalLinks = [
  { label: "About",   href: "/about" },
  { label: "Privacy", href: "/privacy" },
]

export default function Footer() {
  return (
    <footer style={{ background: "#0a0f1e", borderTop: "1px solid #1f2937", padding: "3rem 1.5rem 2rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "3rem", justifyContent: "space-between", marginBottom: "2.5rem" }}>
          <div>
            <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.2rem", color: "#f0b429", marginBottom: "0.5rem" }}>
              Quick<span style={{ color: "#fff" }}>Calc</span>
            </p>
            <p style={{ color: "#4b5563", fontSize: "0.85rem", maxWidth: "240px", lineHeight: 1.7 }}>
              Free UK financial calculators. No sign-up, no nonsense.
            </p>
          </div>
          <div>
            <p style={{ color: "#6b7280", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Calculators</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {calcLinks.map(l => <a key={l.href} href={l.href} className="footer-link">{l.label}</a>)}
            </div>
          </div>
          <div>
            <p style={{ color: "#6b7280", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Company</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {legalLinks.map(l => <a key={l.href} href={l.href} className="footer-link">{l.label}</a>)}
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid #1f2937", paddingTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ color: "#374151", fontSize: "0.78rem" }}>
            © {new Date().getFullYear()} QuickCalc — For guidance only. Not financial advice.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <a href="/privacy" className="footer-link" style={{ fontSize: "0.78rem" }}>Privacy Policy</a>
            <a href="/about"   className="footer-link" style={{ fontSize: "0.78rem" }}>About</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

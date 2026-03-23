const links = [
  { label: "Take-Home Pay", href: "/calculators/take-home-pay" },
  { label: "Mortgage",      href: "/calculators/mortgage" },
  { label: "Stamp Duty",    href: "/calculators/stamp-duty" },
  { label: "Loan",          href: "/calculators/loan" },
  { label: "Savings",       href: "/calculators/savings" },
  { label: "About",         href: "/about" },
]

export default function NavBar() {
  return (
    <nav style={{ background: "#0a0f1e", borderBottom: "1px solid #1f2937", position: "sticky", top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 1.5rem", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href="/" style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.35rem", color: "#f0b429", textDecoration: "none", letterSpacing: "-0.02em" }}>
          Quick<span style={{ color: "#fff" }}>Calc</span>
        </a>
        <div style={{ display: "flex", gap: "1.75rem", alignItems: "center" }}>
          {links.map(link => (
            <a key={link.href} href={link.href} className="nav-link">{link.label}</a>
          ))}
        </div>
      </div>
    </nav>
  )
}

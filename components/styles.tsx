export const inputStyle: React.CSSProperties = {
  width: "100%",
  border: "1.5px solid #e5e7eb",
  borderRadius: "10px",
  padding: "0.75rem 1rem",
  fontSize: "1rem",
  color: "#0a0f1e",
  outline: "none",
  fontFamily: "DM Sans, sans-serif",
  background: "#fff",
  transition: "border-color 0.2s",
}

export const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.85rem",
  fontWeight: 600,
  color: "#374151",
  marginBottom: "0.4rem",
  fontFamily: "DM Sans, sans-serif",
}

export const gbp = (n: number) => "£" + Math.round(n).toLocaleString("en-GB")

export function ResultRow({ label, value, red = false }: { label: string; value: string; red?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.8rem 0", borderBottom: "1px solid #1f2937" }}>
      <span style={{ color: "#9ca3af", fontSize: "0.9rem" }}>{label}</span>
      <span style={{ fontWeight: 700, fontSize: "0.95rem", color: red ? "#f87171" : "#fff" }}>{value}</span>
    </div>
  )
}

export function BigResult({ label, value, sub, color }: { label: string; value: string; sub?: string; color: string }) {
  return (
    <div style={{ textAlign: "center", marginBottom: sub ? "1.5rem" : "0" }}>
      <p style={{ color: "#6b7280", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.4rem" }}>{label}</p>
      <p style={{ color: color, fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 5vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: sub ? "0.25rem" : 0 }}>{value}</p>
      {sub && <p style={{ color: "#4b5563", fontSize: "0.875rem" }}>{sub}</p>}
    </div>
  )
}

export function CalcButton({ label, color, onClick }: { label: string; color: string; onClick: () => void }) {
  return (
    <button onClick={onClick} style={{
      width: "100%",
      background: "#0a0f1e",
      color: color,
      border: "2px solid " + color + "40",
      borderRadius: "10px",
      padding: "0.9rem",
      fontSize: "1rem",
      fontWeight: 700,
      fontFamily: "Syne, sans-serif",
      cursor: "pointer",
      letterSpacing: "-0.01em",
      transition: "background 0.15s",
    }}
    onMouseEnter={e => (e.currentTarget.style.background = color + "18")}
    onMouseLeave={e => (e.currentTarget.style.background = "#0a0f1e")}
    >
      {label}
    </button>
  )
}

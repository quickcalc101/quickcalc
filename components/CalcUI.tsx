"use client"
import React from "react"

export const gbp = (n: number) => "£" + Math.round(n).toLocaleString("en-GB")

export function Field({ label, value, onChange, placeholder, type = "number", accent }: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; type?: string; accent?: string;
}) {
  return (
    <div>
      <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="calc-input"
        style={{ borderColor: undefined }}
        onFocus={e => { if (accent) e.target.style.borderColor = accent }}
        onBlur={e => e.target.style.borderColor = "#e5e7eb"}
      />
    </div>
  )
}

export function SelectField({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)} className="calc-select">
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}

export function CalcButton({ label, color, onClick }: { label: string; color: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="calc-btn" style={{ color }}>
      {label}
    </button>
  )
}

export function BigResult({ label, value, sub, color }: { label: string; value: string; sub?: string; color: string }) {
  return (
    <div style={{ textAlign: "center", marginBottom: "0.5rem" }}>
      <p style={{ color: "#6b7280", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.35rem" }}>{label}</p>
      <p style={{ color, fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 5vw, 2.75rem)", fontWeight: 800, letterSpacing: "-0.03em" }}>{value}</p>
      {sub && <p style={{ color: "#4b5563", fontSize: "0.875rem", marginTop: "0.25rem" }}>{sub}</p>}
    </div>
  )
}

export function Divider() {
  return <div style={{ height: "1px", background: "#1f2937", margin: "1.25rem 0" }} />
}

export function ResultRow({ label, value, red = false }: { label: string; value: string; red?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.7rem 0", borderBottom: "1px solid #1f2937" }}>
      <span style={{ color: "#9ca3af", fontSize: "0.875rem" }}>{label}</span>
      <span style={{ fontWeight: 700, color: red ? "#f87171" : "#fff", fontSize: "0.9rem" }}>{value}</span>
    </div>
  )
}

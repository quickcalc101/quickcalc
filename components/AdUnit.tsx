export default function AdUnit({ slot }: { slot: "sidebar" | "leaderboard" }) {
  return (
    <div style={{
      width: "100%",
      minHeight: slot === "sidebar" ? 280 : 90,
      background: "#f3f4f6",
      border: "1px dashed #d1d5db",
      borderRadius: "12px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#9ca3af",
      fontSize: "0.7rem",
      fontWeight: 600,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
    }}>
      Advertisement
    </div>
  )
}

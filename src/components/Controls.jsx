/* ═══════════════════════════════════════════
   Controls Component
   ───────────────────────────────────────────
   Bottom-left controls for simulation:
   • Pause / Resume toggle
   • Speed multiplier (0.5×, 1×, 3×, 10×)
   • Show/hide orbit paths
   ═══════════════════════════════════════════ */

const SPEEDS = [
  { label: "0.5×", val: 0.5 },
  { label: "1×", val: 1 },
  { label: "3×", val: 3 },
  { label: "10×", val: 10 },
];

export default function Controls({
  isPaused,
  onTogglePause,
  speedMultiplier,
  onSpeedChange,
  showOrbits,
  onToggleOrbits,
}) {
  const btnBase = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "rgba(255,255,255,0.6)",
    padding: "8px 14px",
    borderRadius: 8,
    fontFamily: "'Outfit', sans-serif",
    fontSize: 12,
    cursor: "pointer",
    backdropFilter: "blur(10px)",
    transition: "all 0.3s",
    display: "flex",
    alignItems: "center",
    gap: 6,
  };

  return (
    <div
      style={{
        position: "absolute",
        bottom: 24,
        left: 32,
        zIndex: 10,
        display: "flex",
        gap: 8,
        alignItems: "center",
      }}
    >
      {/* Pause / Play */}
      <button onClick={onTogglePause} style={btnBase}>
        {isPaused ? "▶" : "❚❚"} {isPaused ? "Reanudar" : "Pausa"}
      </button>

      {/* Speed selector */}
      <div
        style={{
          display: "flex",
          gap: 4,
          background: "rgba(255,255,255,0.03)",
          padding: "4px 6px",
          borderRadius: 8,
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {SPEEDS.map((s) => (
          <button
            key={s.val}
            onClick={() => onSpeedChange(s.val)}
            style={{
              background:
                speedMultiplier === s.val
                  ? "rgba(255,200,50,0.15)"
                  : "transparent",
              border:
                speedMultiplier === s.val
                  ? "1px solid rgba(255,200,50,0.3)"
                  : "1px solid transparent",
              color:
                speedMultiplier === s.val
                  ? "#ffc832"
                  : "rgba(255,255,255,0.35)",
              padding: "5px 10px",
              borderRadius: 6,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Toggle orbits */}
      <button
        onClick={onToggleOrbits}
        style={{
          ...btnBase,
          background: showOrbits
            ? "rgba(255,255,255,0.06)"
            : "rgba(255,255,255,0.02)",
          color: showOrbits
            ? "rgba(255,255,255,0.6)"
            : "rgba(255,255,255,0.25)",
        }}
      >
        {showOrbits ? "◯" : "◌"} Órbitas
      </button>
    </div>
  );
}

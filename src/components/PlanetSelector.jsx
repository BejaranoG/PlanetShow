/* ═══════════════════════════════════════════
   PlanetSelector Component
   ───────────────────────────────────────────
   Circular buttons for quick planet selection.
   Each button shows the planet's color and
   highlights when selected.
   ═══════════════════════════════════════════ */

import { PLANETS } from "../data/planets";

export default function PlanetSelector({ selectedPlanet, onSelect }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 4,
        pointerEvents: "auto",
        background: "rgba(255,255,255,0.03)",
        padding: "6px 8px",
        borderRadius: 40,
        border: "1px solid rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        flexWrap: "wrap",
        maxWidth: 340,
        justifyContent: "center",
      }}
    >
      {PLANETS.map((p) => {
        const isActive = selectedPlanet?.id === p.id;
        return (
          <button
            key={p.id}
            onClick={() => onSelect(isActive ? null : p)}
            title={p.name}
            aria-label={`Seleccionar ${p.name}`}
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: isActive
                ? `2px solid ${p.color}`
                : "2px solid transparent",
              background: isActive
                ? p.color + "22"
                : "rgba(255,255,255,0.03)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.3s ease",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: p.color,
                boxShadow: isActive ? `0 0 12px ${p.color}` : "none",
                transition: "box-shadow 0.3s ease",
              }}
            />
          </button>
        );
      })}
    </div>
  );
}

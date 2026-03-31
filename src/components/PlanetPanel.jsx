/* ═══════════════════════════════════════════
   PlanetPanel Component
   ───────────────────────────────────────────
   Detail panel that slides in when a planet
   is selected. Shows real astronomical data,
   stats grid, and a fun fact.
   ═══════════════════════════════════════════ */

export default function PlanetPanel({ planet, onClose }) {
  if (!planet) return null;

  const stats = [
    { label: "Diámetro", val: planet.facts.diameter },
    { label: "Temperatura", val: planet.facts.temperature },
    { label: "Día", val: planet.facts.dayLength },
    { label: "Año", val: planet.facts.yearLength },
    { label: "Lunas", val: planet.facts.moons },
  ];

  return (
    <div
      key={planet.id}
      style={{
        position: "absolute",
        bottom: 24,
        right: 24,
        zIndex: 20,
        width: 320,
        background: "rgba(8,8,18,0.88)",
        backdropFilter: "blur(30px)",
        border: `1px solid ${planet.color}33`,
        borderRadius: 20,
        padding: "28px 24px",
        animation: "panelIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* Planet name + indicator */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: planet.color,
            boxShadow: `0 0 20px ${planet.glowColor}`,
          }}
        />
        <h2
          style={{
            fontSize: 26,
            fontWeight: 800,
            color: "#fff",
            margin: 0,
            letterSpacing: "-0.5px",
          }}
        >
          {planet.name}
        </h2>
      </div>

      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 10,
          color: "rgba(255,255,255,0.25)",
          letterSpacing: 2,
          marginBottom: 20,
        }}
      >
        {planet.nameEn.toUpperCase()}
      </div>

      {/* Stats grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {stats.map((stat) => (
          <div key={stat.label}>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 9,
                color: "rgba(255,255,255,0.25)",
                letterSpacing: 1.5,
                marginBottom: 3,
                textTransform: "uppercase",
              }}
            >
              {stat.label}
            </div>
            <div style={{ fontSize: 13, color: "#fff", fontWeight: 500 }}>
              {stat.val}
            </div>
          </div>
        ))}
      </div>

      {/* Fun fact card */}
      <div
        style={{
          background: `linear-gradient(135deg, ${planet.color}08, ${planet.color}04)`,
          border: `1px solid ${planet.color}18`,
          borderRadius: 12,
          padding: "14px 16px",
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 9,
            color: planet.color,
            letterSpacing: 1.5,
            marginBottom: 6,
            opacity: 0.7,
          }}
        >
          ✦ DATO CURIOSO
        </div>
        <p
          style={{
            fontSize: 13,
            color: "rgba(255,255,255,0.7)",
            lineHeight: 1.6,
            margin: 0,
            fontWeight: 300,
          }}
        >
          {planet.facts.funFact}
        </p>
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        aria-label="Cerrar panel"
        style={{
          position: "absolute",
          top: 14,
          right: 14,
          background: "rgba(255,255,255,0.05)",
          border: "none",
          color: "rgba(255,255,255,0.35)",
          width: 30,
          height: 30,
          borderRadius: "50%",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          transition: "all 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(255,255,255,0.1)";
          e.currentTarget.style.color = "#fff";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255,255,255,0.05)";
          e.currentTarget.style.color = "rgba(255,255,255,0.35)";
        }}
      >
        ✕
      </button>
    </div>
  );
}

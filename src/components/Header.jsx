/* ═══════════════════════════════════════════
   Header Component
   ───────────────────────────────────────────
   Top-left branding with project title,
   subtitle, and instructions.
   ═══════════════════════════════════════════ */

export default function Header() {
  return (
    <div style={{ pointerEvents: "auto" }}>
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 10,
          color: "rgba(255,200,50,0.5)",
          letterSpacing: 4,
          textTransform: "uppercase",
          marginBottom: 4,
        }}
      >
        Explorador Interactivo
      </div>
      <h1
        style={{
          fontSize: "clamp(32px, 5vw, 56px)",
          fontWeight: 900,
          color: "#fff",
          letterSpacing: "-2px",
          lineHeight: 1,
          margin: 0,
        }}
      >
        COSMOS
      </h1>
      <p
        style={{
          fontSize: 13,
          color: "rgba(255,255,255,0.3)",
          marginTop: 6,
          fontWeight: 300,
          maxWidth: 260,
          lineHeight: 1.5,
        }}
      >
        Haz clic en cualquier planeta para explorar.
        Mueve el mouse para navegar el espacio.
      </p>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   COSMOS — App Component
   ───────────────────────────────────────────────────────────────────────
   Root component that orchestrates the solar system explorer.
   Manages state for planet selection, simulation speed, and UI controls.
   Delegates rendering to the useCosmosRenderer hook.
   ═══════════════════════════════════════════════════════════════════════ */

import { useState, useRef, useCallback, useEffect } from "react";
import { useCosmosRenderer } from "./hooks/useCosmosRenderer";
import Header from "./components/Header";
import PlanetSelector from "./components/PlanetSelector";
import Controls from "./components/Controls";
import PlanetPanel from "./components/PlanetPanel";

export default function App() {
  const canvasRef = useRef(null);

  // ─── State ───
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [showOrbits, setShowOrbits] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [cursor, setCursor] = useState("default");

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 200);
  }, []);

  // ─── Handlers ───
  const handlePlanetClick = useCallback((planet) => {
    setSelectedPlanet((prev) =>
      prev?.id === planet?.id ? null : planet
    );
  }, []);

  const handleCursorChange = useCallback((type) => {
    setCursor(type);
  }, []);

  // ─── Canvas renderer hook ───
  useCosmosRenderer({
    canvasRef,
    selectedPlanet,
    speedMultiplier,
    showOrbits,
    isPaused,
    onPlanetClick: handlePlanetClick,
    onCursorChange: handleCursorChange,
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        background: "#020208",
        fontFamily: "'Outfit', sans-serif",
        position: "relative",
        overflow: "hidden",
        opacity: isLoaded ? 1 : 0,
        transition: "opacity 0.8s ease",
        cursor,
      }}
    >
      {/* Background gradient blobs for depth */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            top: "-20%",
            left: "-15%",
            width: "50%",
            height: "50%",
            background: "radial-gradient(circle, rgba(255,200,50,0.02) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-20%",
            right: "-15%",
            width: "50%",
            height: "50%",
            background: "radial-gradient(circle, rgba(68,102,238,0.02) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      {/* Canvas — the core visualization */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      />

      {/* Header with title + planet selector */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          padding: "24px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          pointerEvents: "none",
          background: "linear-gradient(to bottom, rgba(2,2,8,0.7) 0%, transparent 100%)",
        }}
      >
        <Header />
        <PlanetSelector
          selectedPlanet={selectedPlanet}
          onSelect={setSelectedPlanet}
        />
      </div>

      {/* Simulation controls */}
      <Controls
        isPaused={isPaused}
        onTogglePause={() => setIsPaused(!isPaused)}
        speedMultiplier={speedMultiplier}
        onSpeedChange={setSpeedMultiplier}
        showOrbits={showOrbits}
        onToggleOrbits={() => setShowOrbits(!showOrbits)}
      />

      {/* Planet detail panel */}
      <PlanetPanel
        planet={selectedPlanet}
        onClose={() => setSelectedPlanet(null)}
      />

      {/* Watermark */}
      <div
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 10,
          color: "rgba(255,255,255,0.1)",
          letterSpacing: 2,
          pointerEvents: "none",
        }}
      >
        COSMOS — Solar System Explorer
      </div>
    </div>
  );
}

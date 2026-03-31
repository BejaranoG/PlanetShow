/* ═══════════════════════════════════════════════════════════════════════
   useCosmosRenderer Hook
   ───────────────────────────────────────────────────────────────────────
   Custom hook that manages the Canvas rendering loop, including:
   • Deep space background with radial gradient
   • Multi-layer parallax star field with twinkle
   • Sun with animated corona and glow
   • Elliptical orbit paths
   • Planet rendering with glow, shading, rings, bands
   • Mouse-based hit testing for planet interaction
   
   Separating the rendering logic keeps the main component clean
   and makes the codebase more maintainable.
   ═══════════════════════════════════════════════════════════════════════ */

import { useEffect, useRef } from "react";
import { PLANETS } from "../data/planets";
import { generateStars, PARALLAX_LAYERS } from "../data/stars";

export function useCosmosRenderer({
  canvasRef,
  selectedPlanet,
  speedMultiplier,
  showOrbits,
  isPaused,
  onPlanetClick,
  onCursorChange,
}) {
  const starsRef = useRef(generateStars(400));
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const timeRef = useRef(0);
  const planetPositionsRef = useRef({});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    const dpr = window.devicePixelRatio || 1;

    // ─── Resize handler: keep canvas crisp at all DPIs ───
    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // ═══════════════════════════════════════════
    // RENDER LOOP
    // ═══════════════════════════════════════════
    const render = () => {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      const cx = w / 2;
      const cy = h / 2;
      const maxOrbit = Math.min(w, h) * 0.46;
      const time = timeRef.current;
      const mouse = mouseRef.current;

      // ─── Background: deep space radial gradient ───
      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.7);
      bg.addColorStop(0, "#0a0a1a");
      bg.addColorStop(0.5, "#060612");
      bg.addColorStop(1, "#020208");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // ─── Parallax Star Field ───
      starsRef.current.forEach((star) => {
        const px = (mouse.x - 0.5) * PARALLAX_LAYERS[star.layer] * w;
        const py = (mouse.y - 0.5) * PARALLAX_LAYERS[star.layer] * h;
        const sx = star.x * w + px;
        const sy = star.y * h + py;
        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.3 + 0.7;
        const alpha = star.brightness * twinkle;

        ctx.beginPath();
        ctx.arc(sx, sy, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();

        // Cross sparkle on bright stars
        if (star.size > 1.4) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.2})`;
          ctx.lineWidth = 0.3;
          const len = star.size * 3;
          ctx.beginPath();
          ctx.moveTo(sx - len, sy);
          ctx.lineTo(sx + len, sy);
          ctx.moveTo(sx, sy - len);
          ctx.lineTo(sx, sy + len);
          ctx.stroke();
        }
      });

      // ─── Sun rendering ───
      const sunRadius = Math.min(w, h) * 0.04;
      const sunPulse = Math.sin(time * 1.5) * 0.08 + 1;

      // Corona layers (outermost glow)
      for (let i = 5; i >= 0; i--) {
        const r = sunRadius * (1 + i * 0.8) * sunPulse;
        const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        grd.addColorStop(0, `rgba(255, 200, 50, ${0.03 / (i + 1)})`);
        grd.addColorStop(0.5, `rgba(255, 140, 20, ${0.02 / (i + 1)})`);
        grd.addColorStop(1, "transparent");
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Sun body with highlight
      const sunGrad = ctx.createRadialGradient(
        cx - sunRadius * 0.2, cy - sunRadius * 0.2, 0,
        cx, cy, sunRadius
      );
      sunGrad.addColorStop(0, "#fff8e0");
      sunGrad.addColorStop(0.3, "#ffcc33");
      sunGrad.addColorStop(0.7, "#ff9900");
      sunGrad.addColorStop(1, "#cc6600");
      ctx.beginPath();
      ctx.arc(cx, cy, sunRadius, 0, Math.PI * 2);
      ctx.fillStyle = sunGrad;
      ctx.shadowColor = "#ffaa00";
      ctx.shadowBlur = 40;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Sun label
      ctx.font = "300 12px 'Outfit', sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(255,200,50,0.5)";
      ctx.fillText("Sol", cx, cy + sunRadius + 18);

      // ─── Orbit paths ───
      if (showOrbits) {
        PLANETS.forEach((planet) => {
          const orbitR = planet.orbitRadius * maxOrbit + sunRadius + 30;
          ctx.beginPath();
          ctx.arc(cx, cy, orbitR, 0, Math.PI * 2);
          ctx.strokeStyle =
            selectedPlanet?.id === planet.id ? planet.color + "44" : "rgba(255,255,255,0.04)";
          ctx.lineWidth = selectedPlanet?.id === planet.id ? 1.5 : 0.5;
          if (selectedPlanet?.id === planet.id) ctx.setLineDash([4, 8]);
          ctx.stroke();
          ctx.setLineDash([]);
        });
      }

      // ─── Planet rendering ───
      PLANETS.forEach((planet) => {
        const orbitR = planet.orbitRadius * maxOrbit + sunRadius + 30;
        const angle = time * planet.speed * 0.3 * speedMultiplier;
        const px = cx + Math.cos(angle) * orbitR;
        const py = cy + Math.sin(angle) * orbitR * 0.4; // Elliptical perspective

        // Store position for hit testing
        planetPositionsRef.current[planet.id] = { x: px, y: py, orbitR };

        const isSelected = selectedPlanet?.id === planet.id;
        const r = planet.radius * (isSelected ? 1.3 : 1);
        const dimmed = selectedPlanet && !isSelected;

        // Outer glow
        if (!dimmed) {
          const glowR = r * (isSelected ? 4 : 2.5);
          const glow = ctx.createRadialGradient(px, py, r * 0.3, px, py, glowR);
          glow.addColorStop(0, planet.glowColor);
          glow.addColorStop(1, "transparent");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(px, py, glowR, 0, Math.PI * 2);
          ctx.fill();
        }

        // Saturn's rings
        if (planet.rings) {
          ctx.save();
          ctx.translate(px, py);
          ctx.scale(1, 0.3);
          ctx.beginPath();
          ctx.arc(0, 0, r * 2.2, 0, Math.PI * 2);
          ctx.strokeStyle = dimmed ? "rgba(232,213,163,0.05)" : "rgba(232,213,163,0.35)";
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, 0, r * 1.8, 0, Math.PI * 2);
          ctx.strokeStyle = dimmed ? "rgba(232,213,163,0.03)" : "rgba(232,213,163,0.2)";
          ctx.lineWidth = 5;
          ctx.stroke();
          ctx.restore();
        }

        // Planet body with shading gradient
        const bodyGrad = ctx.createRadialGradient(
          px - r * 0.3, py - r * 0.3, 0,
          px, py, r
        );
        bodyGrad.addColorStop(0, planet.color + (dimmed ? "33" : "ff"));
        bodyGrad.addColorStop(0.7, planet.color + (dimmed ? "22" : "cc"));
        bodyGrad.addColorStop(1, planet.color + (dimmed ? "11" : "66"));
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = bodyGrad;
        ctx.fill();

        // Jupiter's atmospheric bands
        if (planet.bands && !dimmed) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.clip();
          for (let b = -3; b <= 3; b++) {
            ctx.fillStyle = `rgba(180,130,80,${0.15 + Math.abs(b) * 0.03})`;
            ctx.fillRect(px - r, py + b * (r * 0.22), r * 2, r * 0.08);
          }
          ctx.restore();
        }

        // Earth's green land patches
        if (planet.id === "earth" && !dimmed) {
          ctx.beginPath();
          ctx.arc(px - r * 0.2, py - r * 0.1, r * 0.3, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(46,204,113,0.25)";
          ctx.fill();
        }

        // Specular light reflection
        if (!dimmed) {
          const hlGrad = ctx.createRadialGradient(
            px - r * 0.35, py - r * 0.35, 0,
            px - r * 0.35, py - r * 0.35, r * 0.7
          );
          hlGrad.addColorStop(0, "rgba(255,255,255,0.25)");
          hlGrad.addColorStop(1, "transparent");
          ctx.fillStyle = hlGrad;
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Planet name label
        if (!dimmed) {
          ctx.font = `${isSelected ? "600 13px" : "300 11px"} 'Outfit', sans-serif`;
          ctx.textAlign = "center";
          ctx.fillStyle = isSelected ? "#fff" : "rgba(255,255,255,0.45)";
          ctx.fillText(planet.name, px, py + r + 18);
        }
      });

      // Advance time
      if (!isPaused) {
        timeRef.current += 0.016;
      }
      animId = requestAnimationFrame(render);
    };

    render();

    // ─── Mouse events for parallax + hit testing ───
    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };

      // Hit test: check if cursor is near a planet
      let found = false;
      for (const planet of PLANETS) {
        const pos = planetPositionsRef.current[planet.id];
        if (!pos) continue;
        const dx = (e.clientX - rect.left) - pos.x;
        const dy = (e.clientY - rect.top) - pos.y;
        if (Math.sqrt(dx * dx + dy * dy) < planet.radius + 12) {
          found = true;
          break;
        }
      }
      onCursorChange(found ? "pointer" : "default");
    };

    const onClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      for (const planet of PLANETS) {
        const pos = planetPositionsRef.current[planet.id];
        if (!pos) continue;
        const dx = mx - pos.x;
        const dy = my - pos.y;
        if (Math.sqrt(dx * dx + dy * dy) < planet.radius + 12) {
          onPlanetClick(planet);
          return;
        }
      }
      onPlanetClick(null);
    };

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("click", onClick);
    };
  }, [canvasRef, selectedPlanet, speedMultiplier, showOrbits, isPaused, onPlanetClick, onCursorChange]);
}

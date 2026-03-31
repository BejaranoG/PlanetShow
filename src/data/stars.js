/* ═══════════════════════════════════════════
   Star Field Generator
   ───────────────────────────────────────────
   Creates a multi-layer parallax star field.
   Each star has its own twinkle animation and
   belongs to one of 3 depth layers.
   ═══════════════════════════════════════════ */

/**
 * Generate an array of star objects for the background.
 * @param {number} count - Number of stars to generate
 * @returns {Array} Star objects with position, size, and animation properties
 */
export function generateStars(count = 400) {
  return Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: Math.random() * 1.8 + 0.3,
    brightness: Math.random() * 0.6 + 0.4,
    twinkleSpeed: Math.random() * 3 + 1,
    twinkleOffset: Math.random() * Math.PI * 2,
    // 3 depth layers: 0 = far (slow parallax), 2 = near (fast parallax)
    layer: Math.random() < 0.3 ? 0 : Math.random() < 0.6 ? 1 : 2,
  }));
}

/** Parallax intensity per depth layer */
export const PARALLAX_LAYERS = [0.01, 0.02, 0.035];

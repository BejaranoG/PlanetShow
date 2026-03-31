/* ═══════════════════════════════════════════
   Planet Data
   ───────────────────────────────────────────
   Real astronomical data with display properties
   for rendering in the canvas visualization.
   
   • orbitRadius: relative distance from sun (0-1)
   • speed: orbital speed multiplier (Earth = 1.0)
   • weight: visual node radius in pixels
   • bands/rings: special rendering flags
   ═══════════════════════════════════════════ */

export const PLANETS = [
  {
    id: "mercury",
    name: "Mercurio",
    nameEn: "Mercury",
    radius: 6,
    orbitRadius: 0.09,
    speed: 4.15,
    color: "#b0a090",
    glowColor: "#b0a09044",
    facts: {
      diameter: "4,879 km",
      dayLength: "59 días terrestres",
      yearLength: "88 días terrestres",
      temperature: "-180°C a 430°C",
      moons: "0",
      funFact:
        "Un día en Mercurio dura más que su año. Es el planeta más pequeño y más cercano al Sol.",
    },
  },
  {
    id: "venus",
    name: "Venus",
    nameEn: "Venus",
    radius: 10,
    orbitRadius: 0.145,
    speed: 1.62,
    color: "#e8c468",
    glowColor: "#e8c46844",
    facts: {
      diameter: "12,104 km",
      dayLength: "243 días terrestres",
      yearLength: "225 días terrestres",
      temperature: "465°C promedio",
      moons: "0",
      funFact:
        "Venus gira al revés — el Sol sale por el oeste. Es el planeta más caliente, incluso más que Mercurio.",
    },
  },
  {
    id: "earth",
    name: "Tierra",
    nameEn: "Earth",
    radius: 11,
    orbitRadius: 0.2,
    speed: 1.0,
    color: "#4da6ff",
    glowColor: "#4da6ff44",
    accent: "#2ecc71",
    facts: {
      diameter: "12,742 km",
      dayLength: "24 horas",
      yearLength: "365.25 días",
      temperature: "15°C promedio",
      moons: "1",
      funFact:
        "El único planeta conocido con vida. El 71% de su superficie está cubierta de agua.",
    },
  },
  {
    id: "mars",
    name: "Marte",
    nameEn: "Mars",
    radius: 8,
    orbitRadius: 0.26,
    speed: 0.53,
    color: "#e07040",
    glowColor: "#e0704044",
    facts: {
      diameter: "6,779 km",
      dayLength: "24.6 horas",
      yearLength: "687 días terrestres",
      temperature: "-65°C promedio",
      moons: "2",
      funFact:
        "Tiene el volcán más grande del sistema solar: Olympus Mons, 3 veces el tamaño del Everest.",
    },
  },
  {
    id: "jupiter",
    name: "Júpiter",
    nameEn: "Jupiter",
    radius: 28,
    orbitRadius: 0.38,
    speed: 0.084,
    color: "#d4a574",
    glowColor: "#d4a57444",
    bands: true,
    facts: {
      diameter: "139,820 km",
      dayLength: "9.9 horas",
      yearLength: "11.9 años terrestres",
      temperature: "-110°C promedio",
      moons: "95",
      funFact:
        "Es tan grande que cabrían 1,300 Tierras dentro. Su Gran Mancha Roja es una tormenta de 400+ años.",
    },
  },
  {
    id: "saturn",
    name: "Saturno",
    nameEn: "Saturn",
    radius: 24,
    orbitRadius: 0.52,
    speed: 0.034,
    color: "#e8d5a3",
    glowColor: "#e8d5a344",
    rings: true,
    facts: {
      diameter: "116,460 km",
      dayLength: "10.7 horas",
      yearLength: "29.4 años terrestres",
      temperature: "-140°C promedio",
      moons: "146",
      funFact:
        "Sus anillos están hechos de hielo y roca. Es tan ligero que flotaría en una bañera gigante.",
    },
  },
  {
    id: "uranus",
    name: "Urano",
    nameEn: "Uranus",
    radius: 16,
    orbitRadius: 0.66,
    speed: 0.012,
    color: "#7ecec1",
    glowColor: "#7ecec144",
    facts: {
      diameter: "50,724 km",
      dayLength: "17.2 horas",
      yearLength: "84 años terrestres",
      temperature: "-195°C promedio",
      moons: "28",
      funFact:
        "Gira de lado — como una pelota rodando. Sus estaciones duran 21 años terrestres cada una.",
    },
  },
  {
    id: "neptune",
    name: "Neptuno",
    nameEn: "Neptune",
    radius: 15,
    orbitRadius: 0.8,
    speed: 0.006,
    color: "#4466ee",
    glowColor: "#4466ee44",
    facts: {
      diameter: "49,244 km",
      dayLength: "16.1 horas",
      yearLength: "164.8 años terrestres",
      temperature: "-200°C promedio",
      moons: "16",
      funFact:
        "Tiene los vientos más rápidos del sistema solar: hasta 2,100 km/h. Fue el primer planeta descubierto por matemáticas.",
    },
  },
];

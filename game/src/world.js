// GRAVEWEAVER world data: one monochrome bone continent, sewn shut
// with a single spool of neon-red silk. Everything is seeded, so the
// continent is identical on every load and every machine.

export const WORLD_W = 9600;
export const WORLD_H = 6400;

export const REGIONS = [
  { name: "Ribcage Flats", tint: "#e8e4da", ink: "#17171c", x: 0, y: 0, w: 3200, h: 3200 },
  { name: "Skull Meridian", tint: "#d9d4c7", ink: "#17171c", x: 3200, y: 0, w: 3200, h: 3200 },
  { name: "Vertebrae Stair", tint: "#f2efe6", ink: "#17171c", x: 6400, y: 0, w: 3200, h: 3200 },
  { name: "Salt Autopsy Fields", tint: "#ffffff", ink: "#17171c", x: 0, y: 3200, w: 3200, h: 3200 },
  { name: "Marrow Hollow", tint: "#cfc9ba", ink: "#17171c", x: 3200, y: 3200, w: 3200, h: 3200 },
  { name: "Femur Causeway", tint: "#e2ddd0", ink: "#17171c", x: 6400, y: 3200, w: 3200, h: 3200 },
  { name: "Jawbone Coast", tint: "#efe9dc", ink: "#17171c", x: 1600, y: 1600, w: 3200, h: 3200 },
  { name: "The Unstitched Deep", tint: "#b9b3a4", ink: "#101014", x: 4800, y: 1600, w: 3200, h: 3200 },
];

const LANDMARK_NAMES = [
  "Whale Rib Cathedral", "First Suture", "Thimble Tower", "Needle Gate",
  "Cranium Observatory", "The Red Knot", "Sternum Bridge", "Pelvis Amphitheatre",
  "Clavicle Crossing", "The Hanging Molar", "Scapula Sail", "Tibia Tollhouse",
  "The Open Thorax", "Ulna Lighthouse", "Radius Rapids", "The Velvet Coffin",
  "Ilium Market", "Sacrum Shrine", "The Last Stitch", "Carpal Clocktower",
  "Metatarsal Mile", "The Silk Vault", "Occipital Arch", "Heartbone Throne",
];

function mulberry(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rng = mulberry(0x9a17e);

export const LANDMARKS = LANDMARK_NAMES.map((name, i) => {
  const col = i % 6;
  const row = Math.floor(i / 6);
  return {
    id: i,
    name,
    x: 900 + col * 1560 + Math.floor(rng() * 420),
    y: 800 + row * 1420 + Math.floor(rng() * 380),
    kind: ["ribs", "skull", "arch", "spine"][i % 4],
    scale: 1 + (i % 3) * 0.35,
  };
});

// Exactly 1,024 autopsy tombs, laid out in seeded burial rows.
export const TOMBS = [];
for (let i = 0; i < 1024; i++) {
  TOMBS.push({
    id: i,
    x: 240 + Math.floor(rng() * (WORLD_W - 480)),
    y: 240 + Math.floor(rng() * (WORLD_H - 480)),
    tilt: rng() * 0.5 - 0.25,
    epitaph: i % 16,
  });
}

export const EPITAPHS = [
  "sewn, not buried", "the thread held", "counted twice", "still warm",
  "a knot for luck", "unfinished hem", "red over white", "mind the needle",
  "stitched at dawn", "no loose ends", "the whale remembers", "tied to the tide",
  "one more stitch", "quiet under silk", "the seam is the road", "held together",
];

const QUEST_VERBS = [
  "Suture the split at", "Knot the red silk around", "Re-thread the seam through",
  "Pin the drifting bone at", "Close the wound beneath", "Anchor the thread to",
];

export const QUESTS = LANDMARKS.slice(0, 18).map((lm, i) => ({
  id: i,
  landmark: lm.id,
  text: QUEST_VERBS[i % QUEST_VERBS.length] + " " + lm.name,
  reward: 30 + i * 5,
}));

// Silk anchor points the player can knot into permanent red bridges.
export const ANCHORS = [];
for (let i = 0; i < 96; i++) {
  ANCHORS.push({
    id: i,
    x: 500 + Math.floor(rng() * (WORLD_W - 1000)),
    y: 500 + Math.floor(rng() * (WORLD_H - 1000)),
  });
}

export function regionAt(x, y) {
  let best = REGIONS[0];
  for (const r of REGIONS) {
    if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) best = r;
  }
  return best;
}

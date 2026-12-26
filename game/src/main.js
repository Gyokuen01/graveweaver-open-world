// GRAVEWEAVER game loop: cross the bone continent on foot or riding
// the needle-sled, stitch red silk between anchor pins to build
// permanent bridges, read epitaphs, and close the eighteen wounds.
import { LANDMARKS, QUESTS, ANCHORS, TOMBS, EPITAPHS, WORLD_W, WORLD_H, regionAt } from "./world.js";
import { drawWorld, drawHud, drawFullMap } from "./render.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const params = new URLSearchParams(location.search);
const shot = params.get("shot") || "";

const state = {
  x: 1500, y: 2600, vx: 0, vy: 0,
  riding: true, silk: 640, t: 0,
  questIndex: 0, quest: QUESTS[0],
  stitches: [], tombsRead: 0, readSet: new Set(),
  region: "Ribcage Flats", banner: "", bannerUntil: 0,
  mapOpen: false, lastAnchor: null, coins: 0,
};

// Pre-sewn showcase stitches so the continent already reads as sewn.
for (let i = 0; i < 6; i++) {
  const a = ANCHORS[i * 6];
  const b = ANCHORS[i * 6 + 3];
  state.stitches.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y });
}

if (shot === "cover") {
  state.x = 1500; state.y = 2600; state.riding = true;
} else if (shot === "map") {
  state.mapOpen = true;
} else if (shot === "stitch") {
  state.x = 4300; state.y = 2100; state.riding = false;
  state.questIndex = 5; state.quest = QUESTS[5];
  state.banner = "Stitched! +55 silk";
} else if (shot === "night") {
  state.x = 7000; state.y = 4200; state.riding = true;
  state.questIndex = 11; state.quest = QUESTS[11];
  state.banner = "The Last Stitch is near";
}

const keys = new Set();
addEventListener("keydown", (e) => {
  keys.add(e.key.toLowerCase());
  if (e.key.toLowerCase() === "m") state.mapOpen = !state.mapOpen;
  if (e.key.toLowerCase() === "e") stitch();
});
addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));

function nearest(list, maxDist) {
  let best = null; let bd = maxDist;
  for (const item of list) {
    const d = Math.hypot(item.x - state.x, item.y - state.y);
    if (d < bd) { bd = d; best = item; }
  }
  return best;
}

function stitch() {
  const anchor = nearest(ANCHORS, 700);
  if (!anchor) { flash("No silk anchor in reach"); return; }
  if (state.lastAnchor && state.lastAnchor.id !== anchor.id) {
    const cost = Math.round(Math.hypot(anchor.x - state.lastAnchor.x, anchor.y - state.lastAnchor.y) / 24);
    if (state.silk < cost) { flash("Not enough silk: need " + cost + " m"); return; }
    state.silk -= cost;
    state.stitches.push({ x1: state.lastAnchor.x, y1: state.lastAnchor.y, x2: anchor.x, y2: anchor.y });
    flash("Bridge stitched! -" + cost + " m silk");
    state.lastAnchor = null;
  } else {
    state.lastAnchor = anchor;
    flash("Thread tied. Reach another anchor and press E");
  }
}

function flash(text) {
  state.banner = text;
  state.bannerUntil = state.t + 2600;
}

function step(dt) {
  state.t += dt;
  if (state.banner && state.t > state.bannerUntil && !shot) state.banner = "";
  state.riding = keys.has("shift") || shot === "cover" || shot === "night";
  const speed = state.riding ? 0.62 : 0.24;
  let dx = 0; let dy = 0;
  if (keys.has("a") || keys.has("arrowleft")) dx -= 1;
  if (keys.has("d") || keys.has("arrowright")) dx += 1;
  if (keys.has("w") || keys.has("arrowup")) dy -= 1;
  if (keys.has("s") || keys.has("arrowdown")) dy += 1;
  if (dx || dy) {
    const len = Math.hypot(dx, dy);
    state.x = Math.max(120, Math.min(WORLD_W - 120, state.x + (dx / len) * speed * dt));
    state.y = Math.max(120, Math.min(WORLD_H - 120, state.y + (dy / len) * speed * dt));
    if (state.riding) state.silk = Math.max(0, state.silk - dt * 0.004);
  }
  state.region = regionAt(state.x, state.y).name;
  const tomb = nearest(TOMBS, 260);
  if (tomb && !state.readSet.has(tomb.id) && !shot) {
    state.readSet.add(tomb.id);
    state.tombsRead += 1;
    state.silk += 4;
    flash("Epitaph: \"" + EPITAPHS[tomb.epitaph] + "\" +4 m silk");
  }
  const target = LANDMARKS[state.quest.landmark];
  if (Math.hypot(target.x - state.x, target.y - state.y) < 520 && !shot) {
    state.coins += state.quest.reward;
    state.silk += state.quest.reward;
    flash("Wound closed at " + target.name + "! +" + state.quest.reward + " silk");
    state.questIndex = (state.questIndex + 1) % QUESTS.length;
    state.quest = QUESTS[state.questIndex];
  }
}

function frame(now) {
  step(16);
  const w = canvas.width; const h = canvas.height;
  if (state.mapOpen) {
    drawFullMap(ctx, w, h, state);
  } else {
    drawWorld(ctx, {
      camX: state.x, camY: state.y, w, h,
      zoom: 0.34, night: shot === "night",
    }, state);
    drawHud(ctx, w, h, state);
  }
  if (!shot) requestAnimationFrame(frame);
}

// Deterministic self-test hook for headless verification.
window.__graveweaver = {
  counts: {
    landmarks: LANDMARKS.length, tombs: TOMBS.length,
    quests: QUESTS.length, anchors: ANCHORS.length,
  },
  state,
  runSelfTest() {
    const before = { x: state.x, stitches: state.stitches.length };
    state.x = ANCHORS[0].x; state.y = ANCHORS[0].y;
    stitch();
    state.x = ANCHORS[3].x; state.y = ANCHORS[3].y;
    state.silk = 9999;
    stitch();
    return {
      moved: state.x !== before.x,
      stitched: state.stitches.length === before.stitches + 1,
      quest: state.quest.text,
    };
  },
};

frame(0);
if (!shot) requestAnimationFrame(frame);

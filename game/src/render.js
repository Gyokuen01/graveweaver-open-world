// Rendering: hard monochrome bone against black, one neon-red thread.
// The red silk is the only saturated colour in the game, so the route,
// the stitches and the objective read at thumbnail size.
import { REGIONS, LANDMARKS, TOMBS, ANCHORS, WORLD_W, WORLD_H } from "./world.js";

export const RED = "#ff1e3c";
export const BONE = "#f4f0e6";
export const INK = "#101014";

function ribArc(ctx, x, y, r, flip) {
  ctx.beginPath();
  ctx.arc(x, y, r, flip ? Math.PI * 1.05 : Math.PI * 1.95, flip ? Math.PI * 1.95 : Math.PI * 1.05, !flip);
  ctx.stroke();
}

export function drawBoneGiant(ctx, x, y, s, kind) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = BONE;
  ctx.fillStyle = BONE;
  ctx.lineCap = "round";
  if (kind === "ribs") {
    ctx.lineWidth = 26;
    ctx.beginPath(); ctx.moveTo(-260, 60); ctx.quadraticCurveTo(0, -30, 280, 40); ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const bx = -210 + i * 70;
      ctx.lineWidth = 20 - Math.abs(i - 3) * 2;
      ribArc(ctx, bx, 150, 190 - Math.abs(i - 3) * 16, false);
    }
    ctx.beginPath();
    ctx.moveTo(300, 30); ctx.lineTo(430, -70); ctx.lineTo(470, 60); ctx.lineTo(340, 110);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(400, 0, 26, 0, 7); ctx.fill();
  } else if (kind === "skull") {
    ctx.beginPath(); ctx.ellipse(0, -60, 210, 180, 0, 0, 7); ctx.fill();
    ctx.fillRect(-110, 60, 220, 130);
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.ellipse(-80, -70, 52, 66, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(80, -70, 52, 66, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(-30, 60); ctx.lineTo(30, 60); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 6; i++) ctx.fillRect(-100 + i * 36, 120, 12, 70);
  } else if (kind === "arch") {
    ctx.lineWidth = 34;
    ctx.beginPath(); ctx.arc(0, 170, 250, Math.PI, 0); ctx.stroke();
    ctx.lineWidth = 18;
    ctx.beginPath(); ctx.arc(0, 170, 185, Math.PI, 0); ctx.stroke();
    for (const dx of [-250, 250]) {
      ctx.beginPath(); ctx.arc(dx, 185, 44, 0, 7); ctx.fill();
    }
  } else {
    for (let i = 0; i < 6; i++) {
      const yy = 150 - i * 74;
      ctx.beginPath(); ctx.ellipse(0, yy, 120 - i * 8, 40, 0, 0, 7); ctx.fill();
      ctx.fillRect(-16, yy - 66, 32, 40);
    }
  }
  ctx.restore();
}

export function drawThread(ctx, pts, width, glow) {
  if (pts.length < 2) return;
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (glow) {
    ctx.strokeStyle = "rgba(255,30,60,0.35)";
    ctx.lineWidth = width * 3.2;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (const p of pts.slice(1)) ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }
  ctx.strokeStyle = RED;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (const p of pts.slice(1)) ctx.lineTo(p.x, p.y);
  ctx.stroke();
  ctx.restore();
}

export function drawWeaver(ctx, x, y, s, riding, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const bob = Math.sin(t / 180) * 4;
  if (riding) {
    // The needle-sled: a colossal sewing needle ridden like a lance,
    // red silk streaming from its eye.
    ctx.save();
    ctx.rotate(-0.06);
    ctx.fillStyle = "#d8d8de";
    ctx.beginPath();
    ctx.moveTo(-190, 66); ctx.lineTo(300, 30); ctx.lineTo(372, 44); ctx.lineTo(-150, 92);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.ellipse(-150, 72, 34, 10, 0.1, 0, 7); ctx.fill();
    ctx.restore();
    drawThread(ctx, [
      { x: -150, y: 72 }, { x: -300, y: 40 + bob * 2 },
      { x: -470, y: 90 }, { x: -660, y: 30 },
    ], 9, true);
  }
  // Cloaked weaver, black silhouette, red scarf, spool on the back.
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.moveTo(-34, 70 + bob);
  ctx.quadraticCurveTo(-40, -70 + bob, 0, -96 + bob);
  ctx.quadraticCurveTo(44, -70 + bob, 38, 70 + bob);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(4, -104 + bob, 27, 0, 7); ctx.fill();
  ctx.fillStyle = BONE;
  ctx.beginPath(); ctx.arc(12, -108 + bob, 6, 0, 7); ctx.fill();
  ctx.fillStyle = RED;
  ctx.fillRect(-30, -84 + bob, 66, 15);
  ctx.beginPath();
  ctx.moveTo(-28, -76 + bob); ctx.lineTo(-118, -52 + bob * 2); ctx.lineTo(-30, -58 + bob);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#8a6b46";
  ctx.fillRect(-58, -46 + bob, 26, 52);
  ctx.fillStyle = RED;
  for (let i = 0; i < 5; i++) ctx.fillRect(-58, -40 + bob + i * 10, 26, 5);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(24, -40 + bob); ctx.lineTo(88, 6 + bob); ctx.stroke();
  ctx.strokeStyle = "#d8d8de";
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(84, 2 + bob); ctx.lineTo(150, -34 + bob); ctx.stroke();
  ctx.restore();
}

function label(ctx, x, y, text, size, color) {
  ctx.save();
  ctx.font = "700 " + size + "px system-ui, sans-serif";
  ctx.textAlign = "center";
  const w = ctx.measureText(text).width + 22;
  ctx.fillStyle = "rgba(10,10,14,0.82)";
  ctx.beginPath(); ctx.roundRect(x - w / 2, y - size - 8, w, size + 16, 8); ctx.fill();
  ctx.fillStyle = color || BONE;
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function drawWorld(ctx, view, state) {
  const { camX, camY, w, h, night } = view;
  ctx.fillStyle = night ? "#050507" : "#141419";
  ctx.fillRect(0, 0, w, h);
  // Bone-pale ground plane with region tints, seen from a low angle.
  const horizon = h * 0.34;
  const grad = ctx.createLinearGradient(0, horizon, 0, h);
  grad.addColorStop(0, night ? "#8f8a7c" : "#e9e4d6");
  grad.addColorStop(1, night ? "#4c483e" : "#c9c2ae");
  ctx.fillStyle = grad;
  ctx.fillRect(0, horizon, w, h - horizon);
  ctx.fillStyle = night ? "#0a0a10" : "#1c1c24";
  ctx.fillRect(0, 0, w, horizon);
  // A huge pale moon / dead sun.
  ctx.fillStyle = night ? BONE : "#f7f2df";
  ctx.beginPath(); ctx.arc(w * 0.78, h * 0.17, 74, 0, 7); ctx.fill();
  ctx.fillStyle = night ? "#0a0a10" : "#1c1c24";
  ctx.beginPath(); ctx.arc(w * 0.78 + 34, h * 0.15, 62, 0, 7); ctx.fill();

  const sx = (wx) => (wx - camX) * view.zoom + w / 2;
  const sy = (wy) => horizon + (wy - camY) * view.zoom * 0.62 + h * 0.2;

  // Distant bone giants on the horizon.
  for (const lm of LANDMARKS) {
    const x = sx(lm.x);
    if (x < -500 || x > w + 500) continue;
    const depth = Math.max(0.35, Math.min(1.5, 1.6 - (lm.y - camY) / 4200));
    drawBoneGiant(ctx, x, Math.min(sy(lm.y), horizon + 210), depth * lm.scale * 0.55, lm.kind);
  }
  // Tomb rows.
  ctx.fillStyle = night ? "#6d685b" : "#a49c88";
  for (const t of TOMBS) {
    const x = sx(t.x); const y = sy(t.y);
    if (x < -30 || x > w + 30 || y < horizon || y > h + 30) continue;
    const s = Math.max(0.4, Math.min(2.2, (y - horizon) / 180));
    ctx.save(); ctx.translate(x, y); ctx.rotate(t.tilt);
    ctx.fillRect(-7 * s, -26 * s, 14 * s, 26 * s);
    ctx.beginPath(); ctx.arc(0, -26 * s, 7 * s, Math.PI, 0); ctx.fill();
    ctx.restore();
  }
  // Silk anchors: black pins with red heads.
  for (const a of ANCHORS) {
    const x = sx(a.x); const y = sy(a.y);
    if (x < -40 || x > w + 40 || y < horizon || y > h + 40) continue;
    ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 16, y - 64); ctx.stroke();
    ctx.fillStyle = RED;
    ctx.beginPath(); ctx.arc(x + 18, y - 70, 11, 0, 7); ctx.fill();
  }
  // Stitched bridges the player has already sewn.
  for (const seg of state.stitches) {
    drawThread(ctx, [
      { x: sx(seg.x1), y: sy(seg.y1) - 40 },
      { x: (sx(seg.x1) + sx(seg.x2)) / 2, y: (sy(seg.y1) + sy(seg.y2)) / 2 - 130 },
      { x: sx(seg.x2), y: sy(seg.y2) - 40 },
    ], 4, true);
  }
  // The great route thread to the current objective, cutting diagonally.
  const target = LANDMARKS[state.quest.landmark];
  const px = w * 0.34; const py = h * 0.74;
  const tx = Math.max(90, Math.min(w - 90, sx(target.x)));
  const ty = Math.max(horizon + 60, Math.min(h - 190, sy(target.y)));
  drawThread(ctx, [
    { x: px + 60, y: py - 150 },
    { x: (px + tx) / 2, y: Math.min(py, ty) - 190 },
    { x: tx, y: ty - 120 },
  ], 10, true);
  ctx.fillStyle = RED;
  ctx.beginPath(); ctx.arc(tx, ty - 120, 15, 0, 7); ctx.fill();
  label(ctx, Math.max(240, tx), Math.max(215, ty - 150), target.name, 25, "#ffd9de");
  drawWeaver(ctx, px, py, 1.55, state.riding, state.t);
  if (state.banner) label(ctx, w / 2, 92, state.banner, 34, "#ffd9de");
}

export function drawMinimap(ctx, x, y, w, h, state) {
  ctx.save();
  ctx.fillStyle = "rgba(10,10,14,0.88)";
  ctx.beginPath(); ctx.roundRect(x - 8, y - 8, w + 16, h + 16, 12); ctx.fill();
  for (const r of REGIONS) {
    ctx.fillStyle = r.tint;
    ctx.globalAlpha = 0.55;
    ctx.fillRect(x + (r.x / WORLD_W) * w, y + (r.y / WORLD_H) * h,
      (r.w / WORLD_W) * w, (r.h / WORLD_H) * h);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = INK;
  for (const lm of LANDMARKS) {
    ctx.beginPath();
    ctx.arc(x + (lm.x / WORLD_W) * w, y + (lm.y / WORLD_H) * h, 3.4, 0, 7);
    ctx.fill();
  }
  const target = LANDMARKS[state.quest.landmark];
  ctx.strokeStyle = RED; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + (state.x / WORLD_W) * w, y + (state.y / WORLD_H) * h);
  ctx.lineTo(x + (target.x / WORLD_W) * w, y + (target.y / WORLD_H) * h);
  ctx.stroke();
  ctx.fillStyle = RED;
  ctx.beginPath(); ctx.arc(x + (state.x / WORLD_W) * w, y + (state.y / WORLD_H) * h, 6, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(x + (target.x / WORLD_W) * w, y + (target.y / WORLD_H) * h, 5, 0, 7); ctx.fill();
  ctx.restore();
}

export function drawHud(ctx, w, h, state) {
  ctx.save();
  ctx.fillStyle = "rgba(10,10,14,0.88)";
  ctx.beginPath(); ctx.roundRect(24, 24, 470, 148, 14); ctx.fill();
  ctx.fillStyle = RED;
  ctx.font = "800 30px system-ui, sans-serif";
  ctx.fillText("GRAVEWEAVER", 46, 66);
  ctx.fillStyle = BONE;
  ctx.font = "600 21px system-ui, sans-serif";
  ctx.fillText("Task: " + state.quest.text, 46, 102);
  ctx.font = "500 19px system-ui, sans-serif";
  ctx.fillStyle = "#cfc9ba";
  ctx.fillText(
    "Silk " + Math.round(state.silk) + " m   Stitches " + state.stitches.length +
    "   Tombs read " + state.tombsRead + "/1024", 46, 134);
  ctx.fillText(state.region + "  ·  WASD move · Shift ride · E stitch · M map", 46, 160);
  drawMinimap(ctx, w - 316, 32, 284, 190, state);
  ctx.restore();
}

export function drawFullMap(ctx, w, h, state) {
  ctx.fillStyle = "#101014";
  ctx.fillRect(0, 0, w, h);
  const mx = 70; const my = 96; const mw = w - 140; const mh = h - 180;
  for (const r of REGIONS) {
    ctx.fillStyle = r.tint;
    ctx.globalAlpha = 0.8;
    ctx.fillRect(mx + (r.x / WORLD_W) * mw, my + (r.y / WORLD_H) * mh,
      (r.w / WORLD_W) * mw, (r.h / WORLD_H) * mh);
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.strokeRect(mx, my, mw, mh);
  ctx.fillStyle = INK;
  ctx.font = "700 19px system-ui, sans-serif";
  ctx.textAlign = "center";
  for (const r of REGIONS) {
    ctx.fillText(r.name,
      mx + ((r.x + r.w / 2) / WORLD_W) * mw,
      my + ((r.y + r.h / 2) / WORLD_H) * mh);
  }
  for (const seg of state.stitches) {
    drawThread(ctx, [
      { x: mx + (seg.x1 / WORLD_W) * mw, y: my + (seg.y1 / WORLD_H) * mh },
      { x: mx + (seg.x2 / WORLD_W) * mw, y: my + (seg.y2 / WORLD_H) * mh },
    ], 4, false);
  }
  ctx.font = "600 16px system-ui, sans-serif";
  for (const lm of LANDMARKS) {
    const x = mx + (lm.x / WORLD_W) * mw;
    const y = my + (lm.y / WORLD_H) * mh;
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill();
    ctx.fillText(lm.name, x, y - 11);
  }
  const target = LANDMARKS[state.quest.landmark];
  drawThread(ctx, [
    { x: mx + (state.x / WORLD_W) * mw, y: my + (state.y / WORLD_H) * mh },
    { x: mx + (target.x / WORLD_W) * mw, y: my + (target.y / WORLD_H) * mh },
  ], 5, true);
  ctx.fillStyle = RED;
  ctx.beginPath();
  ctx.arc(mx + (state.x / WORLD_W) * mw, my + (state.y / WORLD_H) * mh, 9, 0, 7);
  ctx.fill();
  ctx.fillStyle = BONE;
  ctx.font = "800 34px system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("The Bone Continent — 1,024 tombs, 24 landmarks, 8 regions", 70, 58);
  ctx.font = "600 20px system-ui, sans-serif";
  ctx.fillText("Task: " + state.quest.text + "   (M to close)", 70, h - 34);
}

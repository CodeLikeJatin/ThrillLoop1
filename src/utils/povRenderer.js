/**
 * Deterministic, timeline-synchronized Comic / Animated & POV Adventure Renderer.
 * Renders any timestamp t (in seconds, 0..30+) for all 5 adventures so seeking,
 * pausing, slow-motion (22-27s), and replay stay 100% locked to the master clock.
 */
export function renderAdventureFrame(ctx, width, height, adventureId, t, options = {}) {
  const { isPreview = false, members = [], squadName = "SQUAD" } = options;
  const slowMo = !isPreview && t >= 22 && t < 27;
  const effT = slowMo ? 22 + (t - 22) * 0.42 : t;

  ctx.save();
  ctx.clearRect(0, 0, width, height);

  if (adventureId === "rafting") {
    drawRaftingPOV(ctx, width, height, effT, slowMo);
  } else if (adventureId === "bungee") {
    drawBungeePOV(ctx, width, height, effT, slowMo);
  } else if (adventureId === "paragliding") {
    drawParaglidingPOV(ctx, width, height, effT, slowMo);
  } else if (adventureId === "ziplining") {
    drawZipliningPOV(ctx, width, height, effT, slowMo);
  } else if (adventureId === "balloon") {
    drawBalloonPOV(ctx, width, height, effT, slowMo);
  } else {
    drawHeroMontage(ctx, width, height, effT);
  }

  // In personalized movie mode (!isPreview), apply comic-book halftone, speed lines,
  // animated squad characters with each member's name, and comic action bursts!
  if (!isPreview) {
    drawComicLayer(ctx, width, height, adventureId, t, effT, slowMo, members, squadName);
  } else {
    const vig = ctx.createRadialGradient(
      width * 0.5,
      height * 0.5,
      width * 0.25,
      width * 0.5,
      height * 0.5,
      width * 0.72
    );
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, "rgba(0,0,0,0.58)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, width, height);
  }

  ctx.restore();
}

function drawComicLayer(ctx, w, h, adventureId, t, effT, slowMo, members, squadName) {
  // 1. Scene 1 (0-5s): Animated Comic-Book Cover & Rotating Sunburst
  if (t < 5) {
    drawComicScene1Cover(ctx, w, h, t, members, squadName);
  }

  // 2. Subtle comic halftone dot pattern across top & bottom
  ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
  for (let y = 16; y < h; y += 28) {
    if (y > h * 0.24 && y < h * 0.76) continue;
    for (let x = 16; x < w; x += 28) {
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 2. Dynamic comic speed lines during high-action scenes (Scenes 4 & 5: 15-27s)
  if (t >= 15 && t < 27) {
    const count = slowMo ? 18 : 30;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.32)";
    ctx.lineWidth = 2.5;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + effT * 0.6;
      const r1 = Math.min(w, h) * 0.34 + ((effT * 180 + i * 29) % 70);
      const r2 = r1 + 90;
      ctx.beginPath();
      ctx.moveTo(w * 0.5 + Math.cos(ang) * r1, h * 0.5 + Math.sin(ang) * r1);
      ctx.lineTo(w * 0.5 + Math.cos(ang) * r2, h * 0.5 + Math.sin(ang) * r2);
      ctx.stroke();
    }
  }

  // 3. Animated Comic Squad Characters with Member Names (Scenes 2..6: 5s-30s)
  if (t >= 5 && members.length > 0) {
    const squad = members.slice(0, 6);
    const palette = ["#FF762B", "#29B6F6", "#66BB6A", "#FFB74D", "#AB47BC", "#EF5350"];
    const cheers = ["LET'S GOOO!", "WOOOHOO!", "NO LIMITS!", "EPIC!!", "HOLD ON!", "AWESOME!"];
    const spacing = w / (squad.length + 1);

    squad.forEach((m, idx) => {
      const color = palette[idx % palette.length];
      const baseX = spacing * (idx + 1);
      const bob = Math.sin(effT * 4.2 + idx * 1.3) * (t >= 15 && t < 27 ? 14 : 6);
      const baseY =
        adventureId === "bungee" && t >= 15 && t < 27
          ? h * 0.56 + Math.sin(effT * 2.4 + idx * 0.4) * 44
          : adventureId === "paragliding" && t >= 15 && t < 27
          ? h * 0.54 + Math.cos(effT * 1.8 + idx) * 24
          : h * 0.66 + bob;

      drawComicCharacter(ctx, baseX, baseY, color, m.name, adventureId, t, idx, cheers[idx % cheers.length]);
    });
  }

  // 4. Comic Action Burst Onomatopoeia (Scenes 3, 4, 5)
  if (t >= 10 && t < 27) {
    const sfxMap = {
      rafting: t < 15 ? "GEAR UP!" : t < 22 ? "SPLASH!!" : "MEGA RAPID!!",
      bungee: t < 15 ? "READY?!" : t < 22 ? "FREE FALL!!" : "BOING!!",
      paragliding: t < 15 ? "LAUNCH!" : t < 22 ? "SOARING!!" : "THERMAL LIFT!!",
      ziplining: t < 15 ? "CLIP IN!" : t < 22 ? "ZOOOOM!!" : "TURBO FLY!!",
      balloon: t < 15 ? "IGNITE!" : t < 22 ? "WHOOOOSH!" : "SUNRISE GLOW!"
    };
    const word = sfxMap[adventureId] || "THRILL!!";
    const bx = w * (0.17 + Math.sin(effT * 0.9) * 0.03);
    const by = h * 0.28;
    drawComicBurst(ctx, bx, by, word, effT);
  }

  // 5. Bold Comic Ink Panel Border
  ctx.strokeStyle = "#080808";
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, w - 14, h - 14);
  ctx.strokeStyle = "#FF762B";
  ctx.lineWidth = 3;
  ctx.strokeRect(15, 15, w - 30, h - 30);
}

function drawComicScene1Cover(ctx, w, h, t, members, squadName) {
  // Dark comic backdrop with rotating orange/amber sunburst rays
  ctx.fillStyle = "#0e0e14";
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.translate(w * 0.5, h * 0.5);
  ctx.rotate(t * 0.28);
  const rays = 16;
  for (let i = 0; i < rays; i++) {
    const a1 = (i / rays) * Math.PI * 2;
    const a2 = a1 + (Math.PI * 2) / (rays * 2);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a1) * w, Math.sin(a1) * w);
    ctx.lineTo(Math.cos(a2) * w, Math.sin(a2) * w);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? "rgba(255, 118, 43, 0.22)" : "rgba(255, 224, 102, 0.08)";
    ctx.fill();
  }
  ctx.restore();

  // Animated comic lightning / star accents around edges
  const pulse = 1 + Math.sin(t * 6) * 0.12;
  const corners = [
    [w * 0.12, h * 0.24, "#FFE066"],
    [w * 0.88, h * 0.24, "#FF762B"],
    [w * 0.14, h * 0.78, "#29B6F6"],
    [w * 0.86, h * 0.78, "#66BB6A"]
  ];
  corners.forEach(([cx, cy, col], idx) => {
    ctx.save();
    ctx.translate(cx, cy + Math.sin(t * 4 + idx) * 8);
    ctx.scale(pulse, pulse);
    ctx.rotate(Math.sin(t * 2 + idx) * 0.2);
    ctx.beginPath();
    for (let s = 0; s < 10; s++) {
      const r = s % 2 === 0 ? 28 : 13;
      const a = (s / 10) * Math.PI * 2;
      if (s === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
    ctx.strokeStyle = "#080808";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  });

  // Top-left Comic Issue Tag
  ctx.save();
  ctx.fillStyle = "#080808";
  ctx.fillRect(36, 76, 154, 34);
  ctx.fillStyle = "#FFE066";
  ctx.strokeStyle = "#080808";
  ctx.lineWidth = 3;
  ctx.fillRect(32, 72, 154, 34);
  ctx.strokeRect(32, 72, 154, 34);
  ctx.fillStyle = "#080808";
  ctx.font = "900 14px Outfit, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("ISSUE #01 · POV", 109, 89);
  ctx.restore();
}

function drawComicCharacter(ctx, x, y, color, name, adventureId, t, idx, cheer) {
  ctx.save();
  ctx.translate(x, y);

  // Adventure gear behind character
  if (adventureId === "paragliding") {
    ctx.fillStyle = color;
    ctx.strokeStyle = "#080808";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, -52, 46, 15, 0, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-36, -52);
    ctx.lineTo(-10, -14);
    ctx.moveTo(36, -52);
    ctx.lineTo(10, -14);
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  } else if (adventureId === "bungee" && t >= 15) {
    ctx.strokeStyle = "#FFD54F";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -180);
    ctx.lineTo(0, -24);
    ctx.stroke();
  }

  // Comic body / jacket
  ctx.fillStyle = color;
  ctx.strokeStyle = "#080808";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(-20, -10, 40, 42, 12);
  ctx.fill();
  ctx.stroke();

  // Raised excited arms
  const armWave = Math.sin(t * 7 + idx) * 8;
  ctx.strokeStyle = "#080808";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-20, 2);
  ctx.lineTo(-34, -18 + armWave);
  ctx.moveTo(20, 2);
  ctx.lineTo(34, -18 - armWave);
  ctx.stroke();

  // Paddle for rafting
  if (adventureId === "rafting") {
    ctx.strokeStyle = "#FFE082";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(32, -26 - armWave);
    ctx.lineTo(44, 34 - armWave);
    ctx.stroke();
  }

  // Head
  ctx.fillStyle = "#FFD7B5";
  ctx.strokeStyle = "#080808";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, -26, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Helmet / Goggles
  ctx.fillStyle = "#FF762B";
  ctx.beginPath();
  ctx.arc(0, -30, 19, Math.PI, 0);
  ctx.fill();
  ctx.stroke();

  // Eyes & Big Comic Smile
  ctx.fillStyle = "#080808";
  ctx.beginPath();
  ctx.arc(-6, -24, 2.5, 0, Math.PI * 2);
  ctx.arc(6, -24, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -20, 7, 0.1 * Math.PI, 0.9 * Math.PI);
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Comic Speech Bubble in Scene 4 & 5
  if (t >= 15 && t < 27 && idx % 2 === Math.floor(t) % 2) {
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#080808";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-48, -82, 96, 26, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#080808";
    ctx.font = "900 11px Outfit, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(cheer, 0, -69);
  }

  // Bold Comic Nameplate Banner under character
  const label = (name || "EXPLORER").toUpperCase();
  ctx.font = "900 14px Outfit, sans-serif";
  const tw = Math.max(76, ctx.measureText(label).width + 22);
  ctx.fillStyle = "#080808";
  ctx.fillRect(-tw / 2 + 3, 38 + 3, tw, 26); // hard comic drop shadow
  ctx.fillStyle = "#FFE066";
  ctx.strokeStyle = "#080808";
  ctx.lineWidth = 3;
  ctx.fillRect(-tw / 2, 38, tw, 26);
  ctx.strokeRect(-tw / 2, 38, tw, 26);

  ctx.fillStyle = "#080808";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 0, 51);

  ctx.restore();
}

function drawComicBurst(ctx, x, y, text, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(t * 2) * 0.08 - 0.08);
  const spikes = 12;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 78 : 54;
    const a = (i / (spikes * 2)) * Math.PI * 2;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * (r * 0.62);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = "#FF762B";
  ctx.fill();
  ctx.strokeStyle = "#080808";
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "900 18px Outfit, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

function drawHeroMontage(ctx, w, h, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#0b111e");
  sky.addColorStop(0.55, "#1d2a44");
  sky.addColorStop(1, "#080808");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  for (let layer = 0; layer < 3; layer++) {
    ctx.beginPath();
    ctx.moveTo(0, h);
    const base = h * (0.48 + layer * 0.14);
    for (let x = 0; x <= w; x += 24) {
      const y =
        base +
        Math.sin(x * 0.008 + t * (0.3 + layer * 0.25) + layer * 2) * (36 - layer * 8) +
        Math.cos(x * 0.02 - t * 0.4) * 16;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = layer === 0 ? "#162033" : layer === 1 ? "#111722" : "#080808";
    ctx.fill();
  }

  for (let i = 0; i < 40; i++) {
    const px = ((i * 97 + t * 140) % (w + 40)) - 20;
    const py = ((i * 53 + Math.sin(t + i) * 30) % h + h) % h;
    ctx.fillStyle = i % 3 === 0 ? "rgba(255,118,43,0.45)" : "rgba(255,255,255,0.22)";
    ctx.beginPath();
    ctx.arc(px, py, (i % 3) + 1.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawRaftingPOV(ctx, w, h, t, slowMo) {
  const shakeX = Math.sin(t * 14) * (slowMo ? 3 : 6);
  const shakeY = Math.cos(t * 19) * (slowMo ? 2 : 5);
  ctx.translate(shakeX, shakeY);

  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.45);
  sky.addColorStop(0, "#102840");
  sky.addColorStop(1, "#3d6e8f");
  ctx.fillStyle = sky;
  ctx.fillRect(-10, -10, w + 20, h * 0.46);

  ctx.fillStyle = "#2b211a";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w * 0.32, h * 0.42);
  ctx.lineTo(0, h * 0.72);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#221914";
  ctx.beginPath();
  ctx.moveTo(w, 0);
  ctx.lineTo(w * 0.68, h * 0.42);
  ctx.lineTo(w, h * 0.72);
  ctx.closePath();
  ctx.fill();

  const river = ctx.createLinearGradient(0, h * 0.4, 0, h);
  river.addColorStop(0, "#1d6f8a");
  river.addColorStop(0.5, "#0f4c64");
  river.addColorStop(1, "#072a38");
  ctx.fillStyle = river;
  ctx.fillRect(-10, h * 0.4, w + 20, h * 0.65);

  for (let i = 0; i < 28; i++) {
    const progress = (t * 1.35 + i * 0.14) % 1;
    const y = h * 0.42 + Math.pow(progress, 2.2) * h * 0.58;
    const spread = 0.15 + progress * 0.85;
    const x = w * 0.5 + Math.sin(i * 3.1 + t * 2) * w * 0.36 * spread;
    const rw = 18 + progress * 95;
    ctx.fillStyle = `rgba(225, 248, 255, ${0.15 + progress * 0.55})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rw, 3 + progress * 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#FF762B";
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.96, w * 0.34, h * 0.16, 0, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = "#151515";
  ctx.lineWidth = 6;
  ctx.stroke();

  for (let d = 0; d < 18; d++) {
    const dx = (d * 83 + Math.sin(t + d) * 18) % w;
    const dy = (d * 61 + t * 90) % h;
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.beginPath();
    ctx.arc(dx, dy, 2 + (d % 4), 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBungeePOV(ctx, w, h, t, slowMo) {
  const jumping = t >= 15;
  const zoom = jumping ? 1 + Math.abs(Math.sin((t - 15) * 0.85)) * 1.4 : 1 + Math.sin(t * 0.7) * 0.04;
  const rot = jumping ? Math.sin((t - 15) * 1.4) * 0.18 : 0;

  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate(rot);
  ctx.scale(zoom, zoom);
  ctx.translate(-w / 2, -h / 2);

  const bg = ctx.createRadialGradient(w * 0.5, h * 0.52, 20, w * 0.5, h * 0.52, w * 0.7);
  bg.addColorStop(0, "#1d5b79");
  bg.addColorStop(0.35, "#2b4238");
  bg.addColorStop(0.75, "#3a2e25");
  bg.addColorStop(1, "#12100e");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "#39a0c4";
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(w * 0.25, 0);
  ctx.bezierCurveTo(w * 0.65, h * 0.35, w * 0.3, h * 0.7, w * 0.65, h);
  ctx.stroke();

  if (jumping) {
    const lines = slowMo ? 20 : 36;
    for (let i = 0; i < lines; i++) {
      const ang = (i / lines) * Math.PI * 2 + t * 0.5;
      const r1 = 80 + ((t * 220 + i * 31) % 160);
      const r2 = r1 + 70;
      ctx.strokeStyle = "rgba(255,255,255,0.28)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(w / 2 + Math.cos(ang) * r1, h / 2 + Math.sin(ang) * r1);
      ctx.lineTo(w / 2 + Math.cos(ang) * r2, h / 2 + Math.sin(ang) * r2);
      ctx.stroke();
    }
  }
  ctx.restore();

  if (t >= 10 && t < 15) {
    const count = Math.ceil(15 - t);
    ctx.fillStyle = "rgba(255, 118, 43, 0.9)";
    ctx.font = `900 ${Math.round(h * 0.22)}px Outfit, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(count), w * 0.5, h * 0.48);
  }
}

function drawParaglidingPOV(ctx, w, h, t) {
  const bank = Math.sin(t * 0.45) * 0.06;
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate(bank);
  ctx.translate(-w / 2, -h / 2);

  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.65);
  sky.addColorStop(0, "#0e4d92");
  sky.addColorStop(0.6, "#56a8e8");
  sky.addColorStop(1, "#d8eefc");
  ctx.fillStyle = sky;
  ctx.fillRect(-40, -40, w + 80, h + 80);

  ctx.fillStyle = "rgba(255, 240, 195, 0.7)";
  ctx.beginPath();
  ctx.arc(w * 0.78, h * 0.22, 44, 0, Math.PI * 2);
  ctx.fill();

  for (let c = 0; c < 6; c++) {
    const cx = ((c * 210 + t * 28) % (w + 200)) - 100;
    const cy = h * (0.28 + (c % 3) * 0.1);
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.beginPath();
    ctx.ellipse(cx, cy, 75, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let layer = 0; layer < 3; layer++) {
    ctx.beginPath();
    ctx.moveTo(-40, h + 40);
    const baseY = h * (0.58 + layer * 0.11);
    for (let x = -40; x <= w + 40; x += 28) {
      const y = baseY - Math.abs(Math.sin(x * 0.007 + layer * 1.4 + t * 0.12)) * (95 - layer * 20);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w + 40, h + 40);
    ctx.closePath();
    ctx.fillStyle = layer === 0 ? "#476072" : layer === 1 ? "#2b4141" : "#182b24";
    ctx.fill();
  }

  ctx.fillStyle = "#FF762B";
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.06, w * 0.42, h * 0.12, 0, 0, Math.PI);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.5)";
  ctx.lineWidth = 1.5;
  for (let l = -3; l <= 3; l++) {
    ctx.beginPath();
    ctx.moveTo(w * 0.5 + l * (w * 0.09), h * 0.12);
    ctx.lineTo(w * 0.5 + l * 14, h * 0.75);
    ctx.stroke();
  }
  ctx.restore();
}

function drawZipliningPOV(ctx, w, h, t, slowMo) {
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.45);
  sky.addColorStop(0, "#1a4d2e");
  sky.addColorStop(1, "#7cc6fe");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h * 0.5);

  const ground = ctx.createLinearGradient(0, h * 0.45, 0, h);
  ground.addColorStop(0, "#234f2d");
  ground.addColorStop(1, "#0b2011");
  ctx.fillStyle = ground;
  ctx.fillRect(0, h * 0.45, w, h * 0.55);

  const speed = slowMo ? 0.8 : 2.1;
  for (let i = 0; i < 24; i++) {
    const p = (t * speed + i * 0.09) % 1;
    const scale = Math.pow(p, 2.1);
    const y = h * 0.46 + scale * h * 0.54;
    const lx = w * 0.48 - scale * w * 0.55;
    const rx = w * 0.52 + scale * w * 0.55;
    const r = 10 + scale * 68;
    ctx.fillStyle = i % 2 === 0 ? "#1b4332" : "#2d6a4f";
    ctx.beginPath();
    ctx.arc(lx, y, r, 0, Math.PI * 2);
    ctx.arc(rx, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "#d9d9d9";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(w * 0.5, h * 0.45);
  ctx.lineTo(w * 0.5, 0);
  ctx.stroke();

  ctx.fillStyle = "#FF762B";
  ctx.fillRect(w * 0.46, h * 0.14, w * 0.08, h * 0.07);
}

function drawBalloonPOV(ctx, w, h, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
  sky.addColorStop(0, "#1c1b3a");
  sky.addColorStop(0.45, "#a64d79");
  sky.addColorStop(0.85, "#ff9e5e");
  sky.addColorStop(1, "#ffd28f");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "#ffe599";
  ctx.beginPath();
  ctx.arc(w * 0.62, h * 0.56, 48, 0, Math.PI * 2);
  ctx.fill();

  for (let b = 0; b < 5; b++) {
    const bx = w * (0.18 + b * 0.17) + Math.sin(t * 0.3 + b) * 14;
    const by = h * (0.42 + (b % 2) * 0.09) - t * 0.8;
    ctx.fillStyle = b % 2 === 0 ? "#FF762B" : "#e05a47";
    ctx.beginPath();
    ctx.ellipse(bx, by, 13, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#2b1d12";
    ctx.fillRect(bx - 4, by + 20, 8, 6);
  }

  ctx.fillStyle = "#2b2024";
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 24) {
    ctx.lineTo(x, h * 0.68 + Math.sin(x * 0.01 + t * 0.08) * 22);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  const burnerOn = (t >= 11 && t <= 12.8) || (t >= 17 && t <= 18.8) || (t >= 23 && t <= 24.8);
  if (burnerOn) {
    const flame = ctx.createRadialGradient(w * 0.5, h * 0.12, 4, w * 0.5, h * 0.12, 95);
    flame.addColorStop(0, "rgba(255,255,220,0.95)");
    flame.addColorStop(0.4, "rgba(255,140,40,0.7)");
    flame.addColorStop(1, "rgba(255,100,0,0)");
    ctx.fillStyle = flame;
    ctx.fillRect(w * 0.3, 0, w * 0.4, h * 0.32);
  }

  ctx.fillStyle = "#5c3d24";
  ctx.fillRect(0, h * 0.86, w, h * 0.14);
  ctx.strokeStyle = "#8c6239";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.86);
  ctx.lineTo(w, h * 0.86);
  ctx.stroke();
}

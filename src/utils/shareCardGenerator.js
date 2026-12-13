import { renderAdventureFrame } from "./povRenderer.js";

const POSTER_W = 1080;
const POSTER_H = 1350;

/**
 * Builds the dynamic share URL and inviting message for an adventure.
 */
export function buildAdventureSharePayload(adventure) {
  const origin =
    typeof window !== "undefined" && window.location?.origin && window.location.origin !== "null"
      ? window.location.origin
      : "https://thrillloop.vercel.app";
  const pathname =
    typeof window !== "undefined" && window.location?.pathname
      ? window.location.pathname
      : "/";
  const shareUrl = `${origin}${pathname}?adventure=${encodeURIComponent(adventure.id)}`;
  const displayUrl = `${origin.replace(/^https?:\/\//, "")}/?adventure=${adventure.id}`;

  const title = `THRILLLOOP — ${adventure.name.toUpperCase()}`;
  const text = `${adventure.name.toUpperCase()} · ${adventure.tagline}\n\nWho's joining you for this adventure?`;
  const whatsappText = `${adventure.name.toUpperCase()}\n"${adventure.tagline}"\n\nWho's joining you for this adventure?\n\nExplore it on THRILLLOOP: ${shareUrl}`;

  return { shareUrl, displayUrl, title, text, whatsappText };
}

/**
 * Draws rounded rectangle path.
 */
function roundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

/**
 * Wraps text onto multiple lines within maxWidth.
 */
function wrapLines(ctx, text, maxWidth) {
  const words = String(text || "").trim().split(/\s+/);
  const lines = [];
  let line = "";
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = words[i];
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Captures a representative, bright action frame from an adventure's video asset.
 * Resolves to null cleanly on error or timeout so caller can use procedural fallback.
 */
function captureVideoFrame(videoSrc, timeoutMs = 4500) {
  return new Promise((resolve) => {
    if (!videoSrc || typeof document === "undefined") {
      resolve(null);
      return;
    }

    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.crossOrigin = "anonymous";

    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      video.onloadedmetadata = null;
      video.onseeked = null;
      video.onerror = null;
      try {
        video.pause();
        video.removeAttribute("src");
        video.load();
      } catch {}
      resolve(result);
    };

    const timer = setTimeout(() => finish(null), timeoutMs);

    const drawToOffscreen = () => {
      try {
        const vw = video.videoWidth;
        const vh = video.videoHeight;
        if (!vw || !vh) {
          finish(null);
          return;
        }
        const off = document.createElement("canvas");
        off.width = vw;
        off.height = vh;
        const octx = off.getContext("2d");
        octx.drawImage(video, 0, 0, vw, vh);
        finish(off);
      } catch {
        finish(null);
      }
    };

    video.onerror = () => finish(null);

    video.onloadedmetadata = () => {
      const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 4;
      const targetTime = Math.min(2.2, Math.max(0.4, dur * 0.28));
      try {
        video.currentTime = targetTime;
      } catch {
        drawToOffscreen();
      }
    };

    video.onseeked = () => {
      drawToOffscreen();
    };

    video.src = videoSrc;
  });
}

/**
 * Draws an image/canvas with object-fit: cover framing.
 */
function drawCoverImage(ctx, source, w, h) {
  const sw = source.width || w;
  const sh = source.height || h;
  const scale = Math.max(w / sw, h / sh);
  const dw = sw * scale;
  const dh = sh * scale;
  const dx = (w - dw) / 2;
  const dy = (h - dh) / 2;
  ctx.drawImage(source, dx, dy, dw, dh);
}

/**
 * Generates a high-resolution (1080x1350) PNG share card poster for an adventure.
 * Validates the generated Blob before returning.
 */
export async function generateAdventureShareCard(adventure) {
  const canvas = document.createElement("canvas");
  canvas.width = POSTER_W;
  canvas.height = POSTER_H;
  const ctx = canvas.getContext("2d");

  const { shareUrl, displayUrl } = buildAdventureSharePayload(adventure);

  // 1. Background image: capture real video frame or fall back to procedural POV scene
  const capturedFrame = await captureVideoFrame(adventure.videoSrc);
  let sourceType = "video";

  if (capturedFrame) {
    drawCoverImage(ctx, capturedFrame, POSTER_W, POSTER_H);
  } else {
    sourceType = "procedural";
    renderAdventureFrame(ctx, POSTER_W, POSTER_H, adventure.id, 18.5, { isPreview: true });
  }

  // 2. Dark cinematic atmospheric gradients for legible typography
  const topGrad = ctx.createLinearGradient(0, 0, 0, POSTER_H * 0.42);
  topGrad.addColorStop(0, "rgba(23, 27, 27, 0.88)");
  topGrad.addColorStop(0.55, "rgba(23, 27, 27, 0.42)");
  topGrad.addColorStop(1, "rgba(23, 27, 27, 0)");
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, POSTER_W, POSTER_H * 0.42);

  const bottomGrad = ctx.createLinearGradient(0, POSTER_H * 0.34, 0, POSTER_H);
  bottomGrad.addColorStop(0, "rgba(23, 27, 27, 0)");
  bottomGrad.addColorStop(0.36, "rgba(23, 27, 27, 0.62)");
  bottomGrad.addColorStop(0.68, "rgba(23, 27, 27, 0.92)");
  bottomGrad.addColorStop(1, "#171B1B");
  ctx.fillStyle = bottomGrad;
  ctx.fillRect(0, POSTER_H * 0.34, POSTER_W, POSTER_H * 0.66);

  // Subtle inner poster frame border
  ctx.strokeStyle = "rgba(134, 175, 153, 0.28)";
  ctx.lineWidth = 3;
  roundRectPath(ctx, 28, 28, POSTER_W - 56, POSTER_H - 56, 26);
  ctx.stroke();

  // 3. Top Header: ThrillLoop logo + difficulty / thrill badge
  const padX = 72;
  const topY = 72;

  // Brand mark square (#153D2D)
  ctx.fillStyle = "#153D2D";
  roundRectPath(ctx, padX, topY, 64, 64, 16);
  ctx.fill();
  ctx.strokeStyle = "#86AF99";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#E8E5DF";
  ctx.font = "900 28px Outfit, Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("TL", padX + 32, topY + 33);

  // Brand wordmark
  ctx.textAlign = "left";
  ctx.font = "900 34px Outfit, Inter, sans-serif";
  ctx.fillStyle = "#E8E5DF";
  const prefix = "THRILL";
  ctx.fillText(prefix, padX + 84, topY + 33);
  const prefixW = ctx.measureText(prefix).width;
  ctx.fillStyle = "#86AF99";
  ctx.fillText("LOOP", padX + 84 + prefixW, topY + 33);

  // Right thrill pill
  const thrillLabel = `THRILL ${adventure.thrillRating}/10`;
  ctx.font = "800 22px Inter, sans-serif";
  const pillW = ctx.measureText(thrillLabel).width + 52;
  const pillX = POSTER_W - padX - pillW;
  ctx.fillStyle = "rgba(21, 61, 45, 0.92)";
  roundRectPath(ctx, pillX, topY + 8, pillW, 48, 24);
  ctx.fill();
  ctx.strokeStyle = "rgba(134, 175, 153, 0.5)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#E8E5DF";
  ctx.textAlign = "center";
  ctx.fillText(thrillLabel, pillX + pillW / 2, topY + 33);

  // 4. Lower Poster Hero Copy
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  // Location / Category Kicker
  ctx.fillStyle = "#86AF99";
  ctx.font = "700 22px Inter, sans-serif";
  ctx.fillText(adventure.location.toUpperCase(), padX, 745);

  // Thin accent green divider bar
  ctx.fillStyle = "#86AF99";
  ctx.fillRect(padX, 766, 92, 4);

  // Adventure Title (uppercase cinematic display)
  ctx.fillStyle = "#E8E5DF";
  ctx.font = "900 76px Outfit, Inter, sans-serif";
  const titleLines = wrapLines(ctx, adventure.name.toUpperCase(), POSTER_W - padX * 2);
  let cursorY = 846;
  titleLines.slice(0, 2).forEach((line) => {
    ctx.fillText(line, padX, cursorY);
    cursorY += 82;
  });

  // Catchy Tagline
  ctx.fillStyle = "#86AF99";
  ctx.font = "700 32px Outfit, Inter, sans-serif";
  ctx.fillText(`"${adventure.tagline}"`, padX, cursorY + 8);
  cursorY += 54;

  // Short description
  ctx.fillStyle = "#AAA79F";
  ctx.font = "500 25px Inter, sans-serif";
  const descLines = wrapLines(ctx, adventure.shortDesc, POSTER_W - padX * 2);
  descLines.slice(0, 2).forEach((line) => {
    ctx.fillText(line, padX, cursorY);
    cursorY += 36;
  });

  // 5. Invitation Callout Box
  const inviteY = 1098;
  ctx.fillStyle = "rgba(32, 37, 36, 0.92)";
  roundRectPath(ctx, padX, inviteY, POSTER_W - padX * 2, 102, 20);
  ctx.fill();
  ctx.strokeStyle = "#3A403D";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Forest-green vertical accent bar inside callout
  ctx.fillStyle = "#153D2D";
  roundRectPath(ctx, padX + 14, inviteY + 14, 10, 74, 5);
  ctx.fill();
  ctx.fillStyle = "#86AF99";
  roundRectPath(ctx, padX + 14, inviteY + 14, 10, 32, 5);
  ctx.fill();

  ctx.fillStyle = "#E8E5DF";
  ctx.font = "700 28px Outfit, Inter, sans-serif";
  ctx.fillText("Who's joining you for this adventure?", padX + 44, inviteY + 51);

  ctx.fillStyle = "#AAA79F";
  ctx.font = "500 20px Inter, sans-serif";
  ctx.fillText(`${adventure.difficulty}  ·  ${adventure.duration.split("·")[0].trim()}`, padX + 44, inviteY + 82);

  // 6. Footer URL Bar
  ctx.fillStyle = "#858780";
  ctx.font = "600 21px Inter, sans-serif";
  ctx.fillText("CHOOSE THE THRILL. LIVE THE LOOP.", padX, 1272);

  ctx.textAlign = "right";
  ctx.fillStyle = "#86AF99";
  ctx.font = "700 21px Inter, sans-serif";
  ctx.fillText(displayUrl, POSTER_W - padX, 1272);

  // 7. Export & validate PNG blob
  const blob = await new Promise((resolve) => {
    try {
      canvas.toBlob((b) => resolve(b), "image/png", 0.95);
    } catch {
      resolve(null);
    }
  });

  if (!blob || blob.size < 1024) {
    throw new Error("Generated PNG share card was empty or invalid.");
  }

  const objectUrl = URL.createObjectURL(blob);
  const fileName = `thrillloop-${adventure.id}-share-card.png`;

  return {
    blob,
    objectUrl,
    fileName,
    shareUrl,
    width: POSTER_W,
    height: POSTER_H,
    sourceType
  };
}

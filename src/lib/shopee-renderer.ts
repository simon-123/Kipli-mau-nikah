import { ThemeConfig } from "@/lib/themes";

export function loadCanvasImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let drawW = w;
  let drawH = h;
  let offsetX = x;
  let offsetY = y;

  if (imgRatio > boxRatio) {
    drawW = h * imgRatio;
    offsetX = x - (drawW - w) / 2;
  } else {
    drawH = w / imgRatio;
    offsetY = y - (drawH - h) / 2;
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

export function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.closePath();
}

export function archPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const r = w / 2;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + r);
  ctx.arc(x + r, y + r, r, Math.PI, 0, false);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
}

function drawPhoneFrame(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  screenBg: string,
  renderScreen: (sx: number, sy: number, sw: number, sh: number) => void
) {
  // Deep realistic phone shadow
  ctx.save();
  ctx.shadowColor = "rgba(15, 12, 10, 0.28)";
  ctx.shadowBlur = 28;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 16;
  roundRectPath(ctx, x, y, w, h, 34);
  ctx.fillStyle = "#161413";
  ctx.fill();
  ctx.restore();

  // Subtle metallic rim
  roundRectPath(ctx, x, y, w, h, 34);
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#3A3532";
  ctx.stroke();

  const pad = 8;
  const sx = x + pad;
  const sy = y + pad;
  const sw = w - pad * 2;
  const sh = h - pad * 2;

  ctx.save();
  roundRectPath(ctx, sx, sy, sw, sh, 27);
  ctx.clip();
  ctx.fillStyle = screenBg;
  ctx.fillRect(sx, sy, sw, sh);

  renderScreen(sx, sy, sw, sh);

  // Subtle bottom iOS Safari-style home bar
  roundRectPath(ctx, sx, sy + sh - 34, sw, 34, 0);
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.fill();
  roundRectPath(ctx, sx + 22, sy + sh - 28, sw - 44, 16, 8);
  ctx.fillStyle = "#EFECE6";
  ctx.fill();
  ctx.fillStyle = "#6B6560";
  ctx.font = '500 8px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = "center";
  ctx.fillText("undangan-digital.id", sx + sw / 2, sy + sh - 17);

  // Dynamic Island pill
  roundRectPath(ctx, sx + sw / 2 - 28, sy + 9, 56, 14, 7);
  ctx.fillStyle = "#0F0D0C";
  ctx.fill();

  ctx.restore();
}

function drawMonogramCrest(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  monogram: string,
  color: string,
  serif: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.3;

  // Wreath / crest ring
  ctx.beginPath();
  ctx.arc(cx, cy, 42, 0, Math.PI * 2);
  ctx.stroke();

  ctx.globalAlpha = 0.45;
  ctx.beginPath();
  ctx.arc(cx, cy, 48, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.fillStyle = color;
  ctx.font = `italic 500 22px ${serif}`;
  ctx.textAlign = "center";
  ctx.fillText(monogram, cx, cy + 7);
  ctx.restore();
}

function drawMiniNavDots(
  ctx: CanvasRenderingContext2D,
  cx: number,
  y: number,
  accent: string
) {
  for (let i = 0; i < 6; i++) {
    const dx = cx - 45 + i * 18;
    ctx.beginPath();
    ctx.arc(dx, y, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = i === 0 ? accent : "rgba(255,255,255,0.28)";
    ctx.fill();
  }
}

/**
 * Renders a clean 1080x1080 "Mentahan Shopee" variation image matching the
 * classic Shopee 4-phone staggered mockup layout (zero price/watermark clutter).
 */
export async function renderShopeeThemePoster(
  canvas: HTMLCanvasElement,
  theme: ThemeConfig
) {
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  if (typeof document !== "undefined" && document.fonts) {
    await document.fonts.ready;
  }

  const photo = await loadCanvasImage(theme.image);
  const altPhoto = await loadCanvasImage(
    theme.galleryImages[1] || theme.image
  );
  const p = theme.palette;
  const serif = '"Cormorant Garamond", Georgia, serif';
  const sans = '"Plus Jakarta Sans", system-ui, sans-serif';

  // Clean light archival studio canvas ("mentahan bersih")
  ctx.fillStyle = "#F5F2EC";
  ctx.fillRect(0, 0, 1080, 1080);

  // Soft decorative organic shapes (top-left & bottom-right)
  ctx.save();
  ctx.fillStyle = theme.isDark ? p.bg : p.accent;
  ctx.globalAlpha = theme.isDark ? 0.14 : 0.18;
  ctx.beginPath();
  ctx.arc(170, 210, 240, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(920, 930, 220, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Top-Right Clean Theme Title Pill (Just like "AMBER GRACE" in Shopee listings)
  roundRectPath(ctx, 470, 42, 558, 76, 18);
  ctx.fillStyle = theme.isDark ? p.bg : p.surface;
  ctx.fill();
  ctx.strokeStyle = p.accent;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = theme.isDark ? p.accent : p.text;
  ctx.font = `600 34px ${serif}`;
  ctx.fillText(theme.name.toUpperCase(), 749, 86);
  ctx.fillStyle = theme.isDark ? p.text : p.muted;
  ctx.globalAlpha = 0.78;
  ctx.font = `500 13px ${sans}`;
  ctx.fillText(theme.subtitle.toUpperCase(), 749, 106);
  ctx.globalAlpha = 1;

  // --- PHONE 1 (FAR LEFT, UPPER): HERO FULL PHOTO + CREST ---
  drawPhoneFrame(ctx, 42, 160, 250, 520, p.bg, (sx, sy, sw, sh) => {
    drawImageCover(ctx, photo, sx, sy, sw, sh - 34);
    ctx.fillStyle = "rgba(18, 14, 11, 0.45)";
    ctx.fillRect(sx, sy, sw, sh - 34);

    drawMonogramCrest(
      ctx,
      sx + sw / 2,
      sy + 190,
      theme.couple.monogram,
      "#F7EFE4",
      serif
    );

    ctx.textAlign = "center";
    ctx.fillStyle = "#FAF7F2";
    ctx.font = `400 22px ${serif}`;
    ctx.fillText(
      `${theme.couple.brideShort} & ${theme.couple.groomShort}`,
      sx + sw / 2,
      sy + 275
    );
    ctx.font = `400 10px ${sans}`;
    ctx.fillStyle = "rgba(250, 247, 242, 0.8)";
    ctx.fillText(theme.couple.dateDisplay, sx + sw / 2, sy + 296);

    roundRectPath(ctx, sx + 56, sy + 324, sw - 112, 26, 13);
    ctx.fillStyle = p.accent;
    ctx.fill();
    ctx.fillStyle = theme.isDark ? "#12100E" : "#FAF7F2";
    ctx.font = `600 9px ${sans}`;
    ctx.fillText("Buka Undangan", sx + sw / 2, sy + 340);
  });

  // --- PHONE 2 (CENTER-LEFT, LOWER): COVER + GUEST + ICON DOTS ---
  drawPhoneFrame(ctx, 272, 290, 250, 520, p.bg, (sx, sy, sw, sh) => {
    drawImageCover(ctx, altPhoto, sx, sy, sw, sh - 34);
    ctx.fillStyle = "rgba(20, 16, 12, 0.52)";
    ctx.fillRect(sx, sy, sw, sh - 34);

    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(250, 247, 242, 0.85)";
    ctx.font = `500 9px ${sans}`;
    ctx.fillText("THE WEDDING OF", sx + sw / 2, sy + 72);

    drawMonogramCrest(
      ctx,
      sx + sw / 2,
      sy + 160,
      theme.couple.monogram,
      "#FAF7F2",
      serif
    );

    ctx.fillStyle = "#FAF7F2";
    ctx.font = `400 24px ${serif}`;
    ctx.fillText(
      `${theme.couple.brideShort} & ${theme.couple.groomShort}`,
      sx + sw / 2,
      sy + 240
    );

    ctx.font = `400 10px ${sans}`;
    ctx.fillStyle = "rgba(250, 247, 242, 0.85)";
    ctx.fillText("Kepada Yth. Bapak/Ibu", sx + sw / 2, sy + 278);
    ctx.font = `italic 500 15px ${serif}`;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText("Tamu Undangan", sx + sw / 2, sy + 298);

    roundRectPath(ctx, sx + 54, sy + 324, sw - 108, 28, 14);
    ctx.fillStyle = p.sealBg;
    ctx.fill();
    ctx.fillStyle = p.sealText;
    ctx.font = `600 9px ${sans}`;
    ctx.fillText("Buka Undangan", sx + sw / 2, sy + 341);

    drawMiniNavDots(ctx, sx + sw / 2, sy + 408, p.accent);
  });

  // --- PHONE 3 (CENTER-RIGHT, UPPER): MEMPELAI ARCH PORTRAITS ---
  drawPhoneFrame(ctx, 514, 152, 256, 535, p.bg, (sx, sy, sw) => {
    // Soft themed background
    ctx.fillStyle = p.surface;
    ctx.fillRect(sx, sy, sw, 520);

    ctx.textAlign = "center";
    ctx.fillStyle = p.accent;
    ctx.font = `600 9px ${sans}`;
    ctx.fillText("KEDUA MEMPELAI", sx + sw / 2, sy + 46);

    // Bride Arch
    ctx.save();
    archPath(ctx, sx + 56, sy + 64, sw - 112, 134);
    ctx.clip();
    drawImageCover(ctx, photo, sx + 56, sy + 64, sw - 112, 134);
    ctx.restore();
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 1.5;
    archPath(ctx, sx + 56, sy + 64, sw - 112, 134);
    ctx.stroke();

    ctx.fillStyle = p.text;
    ctx.font = `500 17px ${serif}`;
    ctx.fillText(theme.couple.brideFull.slice(0, 24), sx + sw / 2, sy + 218);
    ctx.fillStyle = p.muted;
    ctx.font = `400 8px ${sans}`;
    ctx.fillText(theme.couple.brideParents.slice(0, 36), sx + sw / 2, sy + 232);

    ctx.fillStyle = p.accent;
    ctx.font = `italic 400 18px ${serif}`;
    ctx.fillText("&", sx + sw / 2, sy + 256);

    // Groom Arch
    ctx.save();
    archPath(ctx, sx + 56, sy + 270, sw - 112, 134);
    ctx.clip();
    drawImageCover(ctx, altPhoto, sx + 56, sy + 270, sw - 112, 134);
    ctx.restore();
    ctx.strokeStyle = p.accent;
    archPath(ctx, sx + 56, sy + 270, sw - 112, 134);
    ctx.stroke();

    ctx.fillStyle = p.text;
    ctx.font = `500 17px ${serif}`;
    ctx.fillText(theme.couple.groomFull.slice(0, 24), sx + sw / 2, sy + 424);
    ctx.fillStyle = p.muted;
    ctx.font = `400 8px ${sans}`;
    ctx.fillText(theme.couple.groomParents.slice(0, 36), sx + sw / 2, sy + 438);
  });

  // --- PHONE 4 (FAR RIGHT, LOWER): COUNTDOWN, ACARA & MAPS ---
  drawPhoneFrame(ctx, 766, 290, 260, 540, p.bg, (sx, sy, sw) => {
    // Top Photo Header
    ctx.save();
    roundRectPath(ctx, sx, sy, sw, 185, 0);
    ctx.clip();
    drawImageCover(ctx, photo, sx, sy, sw, 185);
    ctx.fillStyle = "rgba(18,14,10,0.42)";
    ctx.fillRect(sx, sy, sw, 185);
    ctx.restore();

    ctx.textAlign = "center";
    ctx.fillStyle = "#FAF7F2";
    ctx.font = `400 18px ${serif}`;
    ctx.fillText("Save The Date", sx + sw / 2, sy + 88);

    // Countdown Numbers over photo
    const cd = [
      ["152", "HARI"],
      ["02", "JAM"],
      ["27", "MNT"],
      ["08", "DTK"],
    ];
    cd.forEach((c, idx) => {
      const cx = sx + 38 + idx * 56;
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `600 16px ${sans}`;
      ctx.fillText(c[0], cx, sy + 128);
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.font = `400 7px ${sans}`;
      ctx.fillText(c[1], cx, sy + 140);
    });

    // Lower Event Card
    roundRectPath(ctx, sx + 14, sy + 200, sw - 28, 250, 18);
    ctx.fillStyle = p.surfaceElevated;
    ctx.fill();
    ctx.strokeStyle = p.border;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = p.accent;
    ctx.font = `600 9px ${sans}`;
    ctx.fillText("RANGKAIAN ACARA", sx + sw / 2, sy + 228);

    ctx.fillStyle = p.text;
    ctx.font = `500 16px ${serif}`;
    ctx.fillText(theme.events.ceremonyTitle.slice(0, 26), sx + sw / 2, sy + 254);

    ctx.fillStyle = p.muted;
    ctx.font = `500 9px ${sans}`;
    ctx.fillText(theme.couple.dateDisplay, sx + sw / 2, sy + 272);
    ctx.fillText(theme.events.ceremonyTime, sx + sw / 2, sy + 286);

    ctx.fillStyle = p.text;
    ctx.font = `600 10px ${sans}`;
    ctx.fillText(theme.events.ceremonyVenue.slice(0, 28), sx + sw / 2, sy + 314);
    ctx.fillStyle = p.muted;
    ctx.font = `400 8px ${sans}`;
    ctx.fillText(theme.events.ceremonyAddress.slice(0, 34), sx + sw / 2, sy + 328);

    // Map CTA
    roundRectPath(ctx, sx + 48, sy + 352, sw - 96, 26, 13);
    ctx.fillStyle = p.accent;
    ctx.fill();
    ctx.fillStyle = theme.isDark ? "#12100E" : "#FAF7F2";
    ctx.font = `600 9px ${sans}`;
    ctx.fillText("Lihat Peta Lokasi", sx + sw / 2, sy + 368);

    // Dress code dots
    theme.events.dressCodeColors.slice(0, 4).forEach((dc, idx) => {
      ctx.beginPath();
      ctx.arc(sx + sw / 2 - 33 + idx * 22, sy + 412, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = dc.hex;
      ctx.fill();
      ctx.strokeStyle = p.border;
      ctx.stroke();
    });
  });

  // Subtle bottom-left region tag (clean, minimal, no price)
  ctx.textAlign = "left";
  ctx.fillStyle = headerMutedColor(theme.isDark);
  ctx.font = `500 15px ${sans}`;
  ctx.fillText(
    `${theme.regionLabel}  •  ${theme.category}`,
    48,
    1024
  );
}

function headerMutedColor(isDark: boolean): string {
  return isDark ? "#5C5349" : "#6B6156";
}

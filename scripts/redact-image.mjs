#!/usr/bin/env node
// Usage: node scripts/redact-image.mjs <in> <out> [operations, applied left to right]
//   --crop x,y,w,h            keep only that box
//   --stitch y1-y2,y3-y4,...  keep those horizontal bands (full width) and stack them top to bottom
//   --block x,y,w,h[,#hex]    cover a rectangle with a solid colour (default #111111)
//   --blur x,y,w,h[,sigma]    blur a rectangle (default sigma 14)
//   --resize W[xH]            resize to width W (height follows unless given)
//   --webp [quality]          write WebP (default quality 82); otherwise the format follows <out>'s extension
// Example: node scripts/redact-image.mjs ops/inbox/embody-checkout-20261205.png public/funnels/embody-checkout.webp \
//            --crop 0,120,1170,1800 --block 80,640,700,90 --resize 900 --webp
//
// Crops and redacts operator screenshots before they go anywhere near the
// repository. Coordinates are pixels in the image as it stands when the
// operation runs (so after a crop, 0,0 is the crop's corner). Use --block for
// names, emails, addresses, card or order numbers: a blur can sometimes be
// read back, a solid block cannot. Metadata (EXIF, GPS) is dropped. The input
// file is never modified and <out> must be a different path. Prints the final
// width and height.
import path from "node:path";
import sharp from "sharp";

const [input, output, ...rest] = process.argv.slice(2);
const die = (m) => {
  console.error(`${m}\nUsage: node scripts/redact-image.mjs <in> <out> [--crop x,y,w,h] [--stitch y1-y2,...] [--block x,y,w,h[,#hex]] [--blur x,y,w,h[,sigma]] [--resize W[xH]] [--webp [quality]]`);
  process.exit(2);
};
if (!input || !output || input.startsWith("--") || output.startsWith("--")) die("need <in> and <out>");
if (path.resolve(input) === path.resolve(output)) die("<out> must differ from <in> (the original is kept)");

const ops = [];
let webp = /\.webp$/i.test(output) ? 82 : null;
for (let i = 0; i < rest.length; i++) {
  const name = rest[i].replace(/^--/, "");
  const hasValue = rest[i + 1] !== undefined && !rest[i + 1].startsWith("--");
  if (name === "webp") webp = hasValue ? Number(rest[++i]) : 82;
  else if (["crop", "stitch", "block", "blur", "resize"].includes(name) && hasValue) ops.push([name, rest[++i]]);
  else die(`bad operation: ${rest[i]}`);
}

const ints = (s) => s.split(",").slice(0, 4).map((n) => Math.round(Number(n)));
const size = async (buf) => {
  const m = await sharp(buf).metadata();
  return { W: m.width, H: m.height };
};
// Clamp a box to the image; refuse one that falls outside it.
function box(spec, W, H, what) {
  const [x, y, w, h] = ints(spec);
  if (![x, y, w, h].every(Number.isFinite) || w <= 0 || h <= 0) die(`--${what} wants x,y,w,h: ${spec}`);
  const left = Math.max(0, x);
  const top = Math.max(0, y);
  const width = Math.min(W, x + w) - left;
  const height = Math.min(H, y + h) - top;
  if (width <= 0 || height <= 0) die(`--${what} ${spec} is outside the ${W}x${H} image`);
  return { left, top, width, height };
}

// Flattened to a lossless PNG between steps so each operation sees real pixels.
let buf = await sharp(input).rotate().png().toBuffer();
for (const [name, value] of ops) {
  const { W, H } = await size(buf);
  if (name === "crop") buf = await sharp(buf).extract(box(value, W, H, "crop")).png().toBuffer();
  else if (name === "stitch") {
    const bands = value.split(",").map((b) => {
      const [y1, y2] = b.split("-").map((n) => Math.round(Number(n)));
      if (!(y2 > y1)) die(`--stitch wants y1-y2 bands: ${b}`);
      return box(`0,${y1},${W},${y2 - y1}`, W, H, "stitch");
    });
    let top = 0;
    const parts = [];
    for (const b of bands) {
      parts.push({ input: await sharp(buf).extract(b).png().toBuffer(), left: 0, top });
      top += b.height;
    }
    buf = await sharp({ create: { width: W, height: top, channels: 4, background: "#ffffff" } }).composite(parts).png().toBuffer();
  } else if (name === "block") {
    const b = box(value, W, H, "block");
    const colour = value.split(",")[4] || "#111111";
    const patch = await sharp({ create: { width: b.width, height: b.height, channels: 3, background: colour } }).png().toBuffer();
    buf = await sharp(buf).composite([{ input: patch, left: b.left, top: b.top }]).png().toBuffer();
  } else if (name === "blur") {
    const b = box(value, W, H, "blur");
    const sigma = Number(value.split(",")[4]) || 14;
    const patch = await sharp(buf).extract(b).blur(sigma).png().toBuffer();
    buf = await sharp(buf).composite([{ input: patch, left: b.left, top: b.top }]).png().toBuffer();
  } else if (name === "resize") {
    const [w, h] = value.split("x").map((n) => Math.round(Number(n)));
    if (!(w > 0)) die(`--resize wants W or WxH: ${value}`);
    buf = await sharp(buf).resize(w, h > 0 ? h : null, { fit: h > 0 ? "fill" : "inside" }).png().toBuffer();
  }
}

const out = sharp(buf);
if (webp !== null) out.webp({ quality: webp, effort: 6 });
else if (/\.jpe?g$/i.test(output)) out.flatten({ background: "#ffffff" }).jpeg({ quality: 88, mozjpeg: true });
else if (/\.png$/i.test(output)) out.png({ compressionLevel: 9 });
else die(`unknown output type: ${output} (use .webp, .png or .jpg, or --webp)`);
const info = await out.toFile(output);
console.log(`${output}: ${info.width}x${info.height} ${info.format}, ${Math.round(info.size / 1024)} KB (${ops.map(([n]) => n).join(" > ") || "no operations"})`);

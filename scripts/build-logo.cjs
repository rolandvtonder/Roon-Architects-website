// Builds the logo variants from Alvin's logo (media/roon-logo-original.png):
//   roon-logo-light.png  for dark backgrounds — grey lettering turned white, blues kept
//   roon-logo-dark.png   for light backgrounds — original colours on transparent
//   roon-mark.png        the blue block mark on its own (favicon, small uses)
const sharp = require('sharp');
const path = require('path');
const root = path.resolve(__dirname, '..');
const src = path.join(root, 'media/roon-logo-original.png');
const out = path.join(root, 'src/assets/brand');

(async () => {
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  const light = Buffer.alloc(data.length), dark = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const sat = max - min; // blue blocks are saturated, lettering is grey
    const ink = Math.round(((255 - min) / 255) * a); // how far from white
    if (sat > 40) {
      light.set([r, g, b, Math.min(255, ink * 1.6)], i);
      dark.set([r, g, b, Math.min(255, ink * 1.6)], i);
    } else {
      light.set([255, 255, 255, Math.min(255, ink * 2.3)], i);
      dark.set([r, g, b, Math.min(255, ink * 1.25)], i);
    }
  }
  const raw = { raw: { width: W, height: H, channels: 4 } };
  await sharp(light, raw).png().toFile(path.join(out, 'roon-logo-light.png'));
  await sharp(dark, raw).png().toFile(path.join(out, 'roon-logo-dark.png'));
  // Find the block mark's bounding box: the saturated pixels left of the SACAP text.
  let x0 = W, x1 = 0, y0 = H, y1 = 0;
  for (let y = 0; y < H; y++) for (let x = Math.round(W * 0.55); x < Math.round(W * 0.9); x++) {
    const i = (y * W + x) * 4;
    const sat = Math.max(data[i], data[i + 1], data[i + 2]) - Math.min(data[i], data[i + 1], data[i + 2]);
    if (sat > 60) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  }
  console.log('mark box', x0, y0, x1, y1);
  // The mark is the first contiguous saturated run; SACAP text sits to its right after a gap.
  let end = x0;
  for (let x = x0; x <= x1; x++) {
    let any = false;
    for (let y = y0; y <= y1; y++) {
      const i = (y * W + x) * 4;
      if (Math.max(data[i], data[i + 1], data[i + 2]) - Math.min(data[i], data[i + 1], data[i + 2]) > 60) { any = true; break; }
    }
    if (any) end = x; else if (x - end > 6) break;
  }
  const box = { left: x0, top: y0, width: end - x0 + 1, height: y1 - y0 + 1 };
  console.log('mark crop', box);
  await sharp(dark, raw).extract(box).png().toFile(path.join(out, 'roon-mark.png'));
  console.log('ok');
})();

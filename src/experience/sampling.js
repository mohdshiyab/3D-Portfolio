import { SHIYAB_GLYPHS } from "./glyphs";
// A deterministic sequence keeps correspondence stable on resize and reverse playback.
// Z is a shallow relief inferred from brightness and distance from the silhouette.
export function samples(image, n, cutout = false) {
  const canvas = document.createElement("canvas"),
    signature = !image;
  const w = (canvas.width = signature
      ? 1164
      : Math.round((image.width / image.height) * 680)),
    h = (canvas.height = signature ? 320 : 680);
  const c = canvas.getContext("2d", { willReadFrequently: true });
  if (signature) {
    c.scale(2, 2);
    c.fillStyle = "white";
    for (const [advance, path] of SHIYAB_GLYPHS) {
      c.fill(new Path2D(path), "evenodd");
      c.translate(advance + 5, 0);
    }
  } else c.drawImage(image, 0, 0, w, h);
  const bytes = c.getImageData(0, 0, w, h).data;
  const positions = new Float32Array(n * 3),
    tones = new Float32Array(n * 4),
    random = new Float32Array(n);
  let state = 83172;
  function rng() {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  }
  const lum = (i) =>
    (bytes[i] * 0.28 + bytes[i + 1] * 0.61 + bytes[i + 2] * 0.11) / 255;
  for (let k = 0; k < n; k++) {
    let x, y, i;
    do {
      x = rng();
      y = rng();
      i = (Math.floor(y * h) * w + Math.floor(x * w)) * 4;
    } while (bytes[i + 3] < 104);
    const l = lum(i),
      r = rng(),
      e =
        Math.abs(l - (lum(Math.min(bytes.length - 4, i + 8)) || 0)) +
        Math.abs(l - (lum(Math.max(0, i - w * 8)) || 0));
    const boundary =
      cutout &&
      ((bytes[i + 40 + 3] || 0) < 100 ||
        (bytes[i - 40 + 3] || 0) < 100 ||
        (bytes[i - w * 8 + 3] || 0) < 100);
    const spread = cutout
      ? Math.pow(r, 10) *
        (0.012 + (0.2 + 0.65 * y) * 0.063 + Number(boundary) * 0.13)
      : 0;
    const side = x < 0.45 ? -1 : 1;
    positions[3 * k] = x - 0.5 + spread * side;
    positions[3 * k + 1] = 0.5 - y + spread * (rng() - 0.5);
    positions[3 * k + 2] = signature
      ? 0
      : cutout
        ? (0.5 - Math.abs(x - 0.5)) * 0.053 + l * 0.035 - 0.025 + spread * 0.48
        : (l - 0.5) * 0.016;
    tones[4 * k] = l;
    tones[4 * k + 1] = e;
    tones[4 * k + 2] = Math.min(1, spread * 15 + Number(boundary) * 0.18);
    tones[4 * k + 3] = bytes[i + 3] / 255;
    random[k] = r;
  }
  return { positions, tones, random };
}

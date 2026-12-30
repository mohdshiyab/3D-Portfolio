// Shared animation clock with the rest of the portfolio. Each small faceted
// crystal has two pyramids meeting at a tilted, four-sided girdle.
const facets = [
  [0, 1, 2],
  [0, 2, 3],
  [0, 3, 4],
  [0, 4, 1],
  [5, 2, 1],
  [5, 3, 2],
  [5, 4, 3],
  [5, 1, 4],
];
const geometry = [
  [-0.12, -1, 0],
  [0.4, -0.04, 0],
  [0.08, 0.07, 0.32],
  [-0.39, 0.04, 0],
  [0, 0.05, -0.31],
  [0.07, 1, 0],
];
const glass = [
  ["#0a3564", "#0c9aff", "#23dbff", "#e1fcff", "#72aaff"],
  ["#842427", "#ff542e", "#ffac42", "#fff3d9", "#ad68eb"],
];
const pieces = [
  // position, scale, resting angle, depth, rotation rate, palette
  [0.17, 0.27, 0.031, 0.55, 0.75, 0.74, 0],
  [0.13, 0.43, 0.009, 0.97, 0.32, 0.65, 0],
  [0.265, 0.145, 0.011, 1.05, 0.15, 0.98, 0],
  [0.085, 0.78, 0.017, 1, 0.4, 0.73, 0],
  [0.22, 0.916, 0.015, 0.57, 0.16, 0.91, 0],
  [0.79, 0.78, 0.027, 0.9, 0.72, 0.7, 1],
  [0.86, 0.56, 0.011, 0.9, 0.34, 0.97, 1],
  [0.73, 0.882, 0.009, 0.45, 0.24, 0.84, 1],
];
const tau = Math.PI * 2;
function crystal(ctx, x, y, size, roll, pitch, yaw, palette) {
  const cx = Math.cos(pitch),
    sx = Math.sin(pitch),
    cy = Math.cos(yaw),
    sy = Math.sin(yaw);
  const vertices = geometry.map(([a, b, c]) => {
    const u = a * cy + c * sy,
      v = c * cy - a * sy;
    const depth = v * cx + b * sx,
      k = 4 / (4 - depth);
    return [u * k, (b * cx - v * sx) * k, depth];
  });
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(roll);
  ctx.scale(size, size);
  for (const [i, j, k] of facets) {
    const [a, b, c] = [vertices[i], vertices[j], vertices[k]];
    const ux = b[0] - a[0],
      uy = b[1] - a[1],
      uz = b[2] - a[2];
    const vx = c[0] - a[0],
      vy = c[1] - a[1],
      vz = c[2] - a[2];
    const nz = ux * vy - uy * vx;
    if (nz <= 0) continue;
    const nx = uy * vz - uz * vy,
      ny = uz * vx - ux * vz;
    const light = (-0.74 * nx - 0.56 * ny + 0.38 * nz) / Math.hypot(nx, ny, nz);
    const fill = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
    fill.addColorStop(0, palette[light > 0.49 ? 3 : 4]);
    fill.addColorStop(0.36, palette[light > 0 ? 2 : 0]);
    fill.addColorStop(1, palette[light > 0.63 ? 3 : 1]);
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.lineTo(c[0], c[1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = "rgba(245,252,255,.8)";
    ctx.lineWidth = 0.55 / size;
    ctx.stroke();
  }
  ctx.restore();
}
export function startPrisms(node, state, reduced) {
  const canvas = node.querySelector("canvas"),
    ctx = canvas.getContext("2d");
  if (!ctx) return;
  let w = 0,
    h = 0,
    previous = 0,
    seconds = 0,
    px = 0,
    py = 0,
    angle = 0;
  function draw(force = false) {
    const now = performance.now();
    const moving =
      state.drag ||
      Math.abs(state.spin) > 0.005 ||
      Math.abs(px - state.x) + Math.abs(py - state.y) > 0.006;
    if (!force && (reduced || now - previous < (moving ? 14 : 32))) return;
    seconds += reduced ? 0 : Math.min(65, now - previous) * 0.001;
    previous = now;
    const spin = reduced ? 0 : state.spin,
      x = reduced ? 0 : state.x,
      y = reduced ? 0 : state.y;
    if (
      force ||
      Math.abs(px - x) + Math.abs(py - y) + Math.abs(angle - spin) > 0.0005
    ) {
      node.style.setProperty("--px", x.toFixed(4));
      node.style.setProperty("--py", y.toFixed(4));
      node.style.setProperty("--twist", spin.toFixed(4));
      px = x;
      py = y;
      angle = spin;
    }
    ctx.clearRect(0, 0, w, h);
    const focus = Number(node.dataset.focus);
    for (let i = 0; i < pieces.length; i++) {
      const [ax, ay, r, base, z, speed, c] = pieces[i],
        t = seconds * speed + i * 1.73;
      const u = ax + 0.012 * Math.cos(t * 0.7) + (x * 0.07 + spin * 0.16) * z;
      const v =
        ay +
        0.023 * Math.sin(t * 0.74) -
        (y * 0.072 + spin * (ax - 0.5) * 0.43) * z;
      const roll = base + 0.23 * Math.sin(t * 0.57) + spin * 0.75;
      const palette =
        focus === i % 4
          ? [glass[c][0], glass[c][1], glass[c][2], "#fff", glass[1 - c][2]]
          : glass[c];
      crystal(
        ctx,
        u * w,
        v * h,
        r * w,
        roll,
        0.28 * Math.cos(t * 0.51) + y * 0.46,
        t * 0.65 + x * 1.9 + spin * 4,
        palette,
      );
    }
    // Two narrow moving highlights following the lower rim, outside the face.
    for (let i = 0; i < 25; i++) {
      const t = (i * 0.618034 + seconds * (0.032 + (i % 4) * 0.004)) % 1;
      const a = t * tau,
        dx = Math.cos(a) * (0.418 + 0.014 * Math.cos(i * 19)),
        dy = Math.sin(a) * 0.352;
      const u = (0.51 + dx + 0.022 * x) * w,
        v = (0.54 + dy - 0.29 * dx + 0.026 * y) * h;
      const brightness = 0.5 + 0.5 * Math.cos(i * 4 + seconds * 1.8);
      ctx.globalAlpha = brightness * 0.88;
      ctx.fillStyle = dx < 0 ? "#87e5ff" : "#ffb367";
      ctx.beginPath();
      ctx.arc(
        u,
        v,
        Math.max(0.65, w * 0.0013) * (0.72 + 0.6 * brightness),
        0,
        tau,
      );
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function resize() {
    w = node.clientWidth;
    h = node.clientHeight;
    const dpr = Math.min(1.75, devicePixelRatio, 1200 / Math.max(1, w));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(true);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(node);
  resize();
  state.drawFallback = draw;
  return () => {
    observer.disconnect();
    if (state.drawFallback === draw) state.drawFallback = null;
  };
}

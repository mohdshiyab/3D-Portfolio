import * as T from "three";
// Transparent ink plates. The WebGL film maps the artwork and its type to the
// same vertices so that each title bends, travels and defocuses with its image.
export function createEditions() {
  const plates = new Map();
  const draw = (id) => {
    if (plates.has(id)) return plates.get(id);
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 706;
    const c = canvas.getContext("2d");
    const text = (
      s,
      x,
      y,
      size,
      fg = "#fff",
      face = '"Manrope Variable",sans-serif',
      weight = 800,
      spacing = -0.06,
    ) => {
      c.fillStyle = fg;
      c.font = weight + " " + size + "px " + face;
      c.letterSpacing = spacing * size + "px";
      c.fillText(s, x, y, 945);
    };
    const tag = (s, x, y, fg) =>
      text(s, x, y, 23, fg, '"JetBrains Mono",monospace', 500, 0.035);
    function shade(y, dy, color) {
      const g = c.createLinearGradient(0, y, 0, y + dy);
      g.addColorStop(0, color);
      g.addColorStop(1, "transparent");
      c.fillStyle = g;
      c.fillRect(0, y, 1024, dy);
    }
    switch (id) {
      case 0:
        // The project's own artwork already includes a large title.
        break;
      case 1:
        shade(0, 420, "#10063c");
        text("LiveConnect", 40, 184, 164, "#c3f2ff");
        for (let i = 0; i < 26; i++) {
          const h = 8 + Math.abs(Math.sin(i * 1.6) * Math.cos(i * 0.39)) * 42;
          c.fillStyle = "#c3f2ff";
          c.fillRect(55 + 8 * i, 238 - h / 2, 4, h);
        }
        tag("MESSAGING", 300, 247, "#c3f2ff");
        break;
      case 2:
        shade(706, -415, "#111017");
        text("NextGen", 34, 533, 147);
        text("Hire", 34, 659, 147, "#d3ff66");
        tag("INTERVIEWS", 725, 654, "#d3ff66");
        break;
      case 3:
        shade(0, 345, "#103537");
        text("Crowdfunding", 40, 159, 131, "#fff4c7", "Georgia,serif", 500);
        break;
      case 4:
        shade(706, -403, "#080714");
        tag("ALGORITHMIC EXECUTION", 49, 484, "#efff60");
        text("Trading Bot", 31, 653, 166, "#efff60");
        break;
      case 5:
        shade(0, 340, "#001933");
        text("College", 45, 128, 129);
        text("Compass", 45, 236, 129, "#ffce64");
        break;
      case 6:
        shade(706, -430, "#150935");
        text("Real Estate", 68, 629, 172, "#fff1f9", "Georgia,serif", 400);
        break;
      case 7:
        c.fillStyle = "#0748ce";
        c.fillRect(0, 0, 1024, 191);
        text("Service-Hub", 41, 149, 152);
        break;
      case 8:
        c.fillStyle = "#ffd52e";
        c.fillRect(0, 515, 1024, 191);
        text("INVENTORY", 37, 658, 139, "#151519");
        for (let x = 790; x < 967; x += 7) {
          c.fillStyle = "#16161b";
          c.fillRect(x, 555, 1 + (x % 6), 100);
        }
    }
    const ink = new T.CanvasTexture(canvas);
    plates.set(id, ink);
    return ink;
  };
  return { draw, dispose: () => plates.forEach((m) => m.dispose()) };
}

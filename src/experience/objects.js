import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { surface } from "./surface";
import { work } from "./data";
import { HACKATHONS_DATA } from "../data/portfolioData";
const pi = Math.PI;
// All dimensions are in turntable units. Batched parts share a single draw call.
export function createObjects(scene, load) {
  const materials = new Map(),
    geometry = new Map(),
    sets = new Map();
  const mat = (color, metalness = 0.16, roughness = 0.46) => {
    const k = color + "-" + metalness + "-" + roughness;
    if (!materials.has(k))
      materials.set(
        k,
        metalness < 0
          ? surface({ color }, true)
          : surface({ color, metalness, roughness }),
      );
    return materials.get(k);
  };
  const carbon = mat(0x101523, 0.4),
    ink = mat(0x070a10),
    steel = mat(0x9aa6b7, 0.76, 0.24),
    gold = mat(0xffb84d, 0.9, 0.21),
    bronze = mat(0xad582b, 0.78, 0.32),
    silver = mat(0xeef2fe, 0.87, 0.19),
    cream = mat(0xffebbf),
    paper = mat(0xfff8e4, 0.02, 0.78),
    green = mat(0x1d614d),
    blue = mat(0x234a96),
    teal = mat(0x165563),
    on = mat(0x5ffff0, -1),
    amber = mat(0xffba55, -1),
    pink = mat(0xfa517a),
    violet = mat(0x6c34ea, 0.46, 0.21);
  function node(p, o, x = 0, y = 0, z = 0) {
    o.position.set(x, y, z);
    p.add(o);
    return o;
  }
  const group = (p, x, y, z) => node(p, new T.Group(), x, y, z);
  function mesh(p, g, m, x, y, z) {
    const o = node(p, new T.Mesh(g, m), x, y, z);
    o.castShadow = !m.isMeshBasicMaterial;
    o.receiveShadow = o.castShadow;
    return o;
  }
  function box(p, m, w, h, d, x, y, z, b = 0.026) {
    const key = [w, h, d, b].join("/");
    if (!geometry.has(key))
      geometry.set(
        key,
        b
          ? new RoundedBoxGeometry(w, h, d, 1, Math.min(w / 2, h / 2, d / 2, b))
          : new T.BoxGeometry(w, h, d),
      );
    return mesh(p, geometry.get(key), m, x, y, z);
  }
  const cyl = (p, m, r, h, x, y, z, top = r) =>
    mesh(p, new T.CylinderGeometry(top, r, h, 48), m, x, y, z);
  const lathe = (p, m, points, x = 0, y = 0, z = 0) =>
    mesh(
      p,
      new T.LatheGeometry(
        points.map((a) => new T.Vector2(...a)),
        64,
      ),
      m,
      x,
      y,
      z,
    );
  function tube(p, m, points, width = 0.022) {
    const curve = new T.CatmullRomCurve3(
      points.map((v) => new T.Vector3(...v)),
    );
    mesh(p, new T.TubeGeometry(curve, 36, width, 8), m, 0, 0, 0);
    return curve;
  }
  function batch(p, m, parts) {
    const obj = new T.InstancedMesh(new T.BoxGeometry(), m, parts.length);
    parts.forEach(([x, y, z, w, h, d], i) =>
      obj.setMatrixAt(
        i,
        new T.Matrix4().makeScale(w, h, d).setPosition(x, y, z),
      ),
    );
    obj.castShadow = !m.isMeshBasicMaterial;
    obj.receiveShadow = true;
    p.add(obj);
  }
  function paint(w, h, draw) {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    draw(canvas.getContext("2d"));
    const tex = new T.CanvasTexture(canvas);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }
  const wood = surface({
    roughness: 0.48,
    map: paint(512, 128, (c) => {
      c.fillStyle = "#955436";
      c.fillRect(0, 0, 512, 128);
      for (let i = 0; i < 160; i++) {
        c.fillStyle = "rgba(42,12,0," + (0.12 + 0.11 * Math.cos(i * 4)) + ")";
        c.fillRect(0, i * 0.8, 512, 1);
      }
    }),
  });
  function texture(url) {
    const m = surface({ map: load(url) }, true);
    m.onBeforeCompile = () => {};
    return m;
  }
  function panel(p, m, w, h, x, y, z) {
    return mesh(p, new T.PlaneGeometry(w, h), m, x, y, z);
  }
  function art(name, accent) {
    return surface(
      {
        map: paint(768, 448, (c) => {
          c.fillStyle = "#081320";
          c.fillRect(0, 0, 768, 448);
          c.fillStyle = accent;
          c.fillRect(0, 0, 768, 9);
          c.font = "bold 45px Arial";
          c.fillText(name, 37, 72);
          if (name === "PCMC") {
            c.fillStyle = "#f3d597";
            c.font = "bold 36px Arial";
            c.fillText("y = sin(x)", 40, 148);
            for (let j = 0; j < 2; j++) {
              c.strokeStyle = j ? "#a4dfd9" : "#739cba";
              c.lineWidth = j ? 6 : 2;
              c.beginPath();
              for (let x = 0; x < 680; x++)
                c.lineTo(x + 42, 284 + (j ? Math.sin(x * 0.021) * 94 : 0));
              c.stroke();
            }
          } else if (name === "PITCH") {
            c.fillStyle = "#f9efe5";
            c.font = "bold 73px Arial";
            c.fillText("From idea", 35, 200);
            c.fillText("to prototype", 35, 285);
            for (let i = 0; i < 6; i++) {
              c.fillStyle = accent;
              c.fillRect(42 + i * 117, 364 - i * 6, 94, 4 + i * 6);
            }
          } else if (name === "INTERFACE" || name === "WEB DESIGN") {
            for (let i = 0; i < 3; i++) {
              let x = 32 + i * 241;
              c.fillStyle = ["#fc818b", "#a491ff", "#4bc6cd"][i];
              c.beginPath();
              c.roundRect(x, 110, 215, 175, 15);
              c.fill();
              c.fillStyle = "#10101c";
              c.beginPath();
              c.arc(x + 90, 196, 55 - i * 8, 0, pi * 2);
              c.fill();
              c.fillStyle = "#eee";
              c.fillRect(x, 313, 113, 15);
              c.fillStyle = "#50637a";
              c.fillRect(x, 349, 173, 9);
              c.fillRect(x, 378, 150, 9);
            }
          } else if (name === "DATA FLOW") {
            for (let i = 0; i < 4; i++) {
              let x = 38 + i * 182;
              c.fillRect(x, 190, 120, 87);
              c.fillRect(x, 270, 80, 10);
              if (i !== 3) c.fillRect(x + 120, 228, 62, 6);
              c.fillStyle = "#a6c3cc";
              c.fillRect(x, 315, 86, 10);
              c.fillStyle = accent;
            }
          } else {
            c.font = "26px monospace";
            [
              "SELECT source_id,",
              "       SUM(value) AS total",
              "FROM sample_batch",
              "WHERE value IS NOT NULL",
              "GROUP BY source_id;",
            ].forEach((l, i) => {
              c.fillStyle = i % 2 ? "#dffbff" : accent;
              c.fillText(l, 35, 130 + i * 51);
            });
            for (let i = 0; i < 8; i++) {
              c.fillStyle = accent;
              c.fillRect(40 + i * 84, 400, 56, -15 - 19 * Math.sin(i));
            }
          }
        }),
      },
      true,
    );
  }
  function display(p, x, y, z, w, material, angle = 0, frame = steel) {
    const g = group(p, x, y, z);
    g.rotation.y = angle;
    box(g, frame, w + 0.14, w * 0.61 + 0.1, 0.115, 0, 0, 0, 0.055);
    box(g, ink, w + 0.09, w * 0.61 + 0.055, 0.05, 0, 0, 0.06);
    panel(g, material, w, w * 0.6, 0, 0, 0.088);
    return g;
  }
  function keyboard(p, x, y, z, w = 1.7) {
    const g = group(p, x, y, z);
    g.scale.setScalar(w / 1.7);
    box(g, steel, 1.77, 0.085, 0.59, 0, 0, 0);
    const keys = [];
    for (let i = 0; i < 13; i++)
      for (let j = 0; j < 4; j++)
        keys.push([
          -0.777 + i * 0.13,
          0.061,
          -0.19 + j * 0.127,
          0.114,
          0.046,
          0.105,
        ]);
    batch(g, ink, keys);
    box(g, on, 0.11, 0.01, 0.09, 0.782, 0.087, 0.19);
    return g;
  }
  function desk(g, m = wood) {
    box(g, m, 4.05, 0.14, 1.95, 0, 0.98, 0, 0.055);
    for (const s of [-1, 1]) {
      box(g, carbon, 0.11, 0.92, 1.58, s * 1.65, 0.46, 0);
      box(g, bronze, 0.23, 0.073, 1.64, s * 1.65, 0.045, 0);
    }
  }
  function laptop(p, x, y, z, angle) {
    const l = group(p, x, y, z);
    l.rotation.y = angle;
    box(l, silver, 2.3, 0.095, 1.4, 0, 0.01, 0, 0.04);
    keyboard(l, 0, 0.08, -0.09, 1.94);
    box(l, steel, 0.66, 0.014, 0.27, 0, 0.07, 0.476);
    display(
      l,
      0,
      0.76,
      -0.747,
      2.15,
      art("WEB DESIGN", "#f9b15b"),
      0,
      silver,
    ).rotation.x = -0.18;
    return l;
  }
  function lamp(p, x, y, z) {
    const g = group(p, x, y, z);
    cyl(g, bronze, 0.28, 0.08, 0, 0.04, 0);
    tube(
      g,
      gold,
      [
        [0, 0.02, 0],
        [-0.22, 0.88, 0],
        [0.05, 1.68, 0],
        [0.62, 1.9, 0],
      ],
      0.046,
    );
    cyl(g, green, 0.376, 0.38, 0.65, 1.77, 0, 0.17);
    cyl(g, amber, 0.342, 0.034, 0.65, 1.575, 0);
  }
  function books(p, x, y, z) {
    const g = group(p, x, y, z);
    [green, bronze, blue].forEach((m, i) => {
      const b = group(g, 0, 0.122 + i * 0.236, 0);
      b.rotation.y = -0.31 + i * 0.19;
      box(b, m, 1.24, 0.24, 0.914, 0, 0, 0, 0.04);
      box(b, paper, 1.14, 0.17, 0.916, 0.045, 0, 0.005, 0.016);
      box(b, gold, 0.04, 0.2, 0.924, -0.52, 0, 0);
    });
  }
  function school(g) {
    desk(g);
    books(g, -1.21, 1.06, 0.1);
    lamp(g, -1.55, 1.06, -0.57);
    const pad = group(g, 0.5, 1.09, 0.19);
    pad.rotation.y = 0.29;
    box(pad, cream, 1.8, 0.075, 1.26, 0, 0, 0);
    box(pad, paper, 1.77, 0.036, 1.21, 0, 0.053, 0.01);
    batch(
      pad,
      steel,
      Array.from({ length: 9 }, (_, i) => [
        0,
        0.08,
        -0.45 + 0.11 * i,
        1.49,
        0.007,
        0.009,
      ]),
    );
    cyl(pad, blue, 0.042, 1.36, 0.14, 0.133, 0.1).rotation.z = 1.22;
    display(g, 0.65, 1.995, -0.83, 2.29, art("PCMC", "#f9ca74"), -0.12, wood);
    cyl(g, green, 0.202, 0.56, 1.65, 1.34, 0.35);
    for (let i = 0; i < 5; i++)
      cyl(
        g,
        [wood, gold, blue][i % 3],
        0.024,
        0.94,
        1.65 + 0.047 * (i - 2),
        1.74,
        0.36,
      ).rotation.z = (i - 2) * -0.125;
  }
  function campus(g) {
    cyl(g, green, 2.37, 0.09, 0, 0.05, 0);
    box(g, cream, 3.96, 1.95, 1.32, 0, 1.1, -0.47);
    box(g, wood, 4.18, 0.155, 1.59, 0, 2.08, -0.47);
    for (let j = 0; j < 2; j++) {
      const parts = [];
      for (let i = -5; i <= 5; i++)
        parts.push([i * 0.345, 0.71 + j * 0.866, 0.201, 0.213, 0.47, 0.052]);
      batch(g, teal, parts);
    }
    for (let i = 0; i < 4; i++)
      box(
        g,
        paper,
        2.88 - 0.13 * i,
        0.09,
        0.49,
        0,
        0.135 + i * 0.089,
        1.3 - 0.32 * i,
      );
    for (let x of [-1, -0.6, 0.6, 1]) {
      cyl(g, paper, 0.129, 1.74, x, 0.998, 0.578, 0.099);
      cyl(g, cream, 0.16, 0.15, x, 1.82, 0.578);
      cyl(g, cream, 0.162, 0.153, x, 0.305, 0.578);
    }
    box(g, cream, 2.76, 0.17, 1.01, 0, 1.96, 0.396);
    const roof = new T.Shape();
    roof.moveTo(-1.39, 0);
    roof.lineTo(1.39, 0);
    roof.lineTo(0, 0.78);
    roof.closePath();
    mesh(
      g,
      new T.ExtrudeGeometry(roof, {
        depth: 0.8,
        bevelSize: 0.02,
        bevelThickness: 0.03,
        bevelSegments: 2,
      }),
      cream,
      0,
      2.06,
      0.079,
    );
    for (let s of [-1, 1]) {
      tube(
        g,
        bronze,
        [
          [s * 1.4, 2.047, 0.943],
          [s * 0.75, 2.43, 0.943],
          [0, 2.84, 0.943],
        ],
        0.056,
      );
      for (let i = 0; i < 3; i++) {
        const x = s * (2 - 0.18 * i),
          z = -0.35 + 0.65 * i;
        cyl(g, wood, 0.066, 0.7, x, 0.46, z);
        mesh(
          g,
          new T.IcosahedronGeometry(0.364, 1),
          i % 2 ? green : mat(0x608140),
          x,
          1.18 - 0.16 * i,
          z,
        ).scale.y = 1.6;
      }
    }
    cyl(g, gold, 0.17, 0.04, 0, 2.36, 0.926).rotation.x = pi / 2;
    box(g, wood, 0.85, 1.19, 0.14, 0, 0.885, 0.262);
  }
  function developer(g) {
    desk(g, blue);
    box(g, steel, 0.226, 0.971, 0.14, -0.38, 1.53, -0.38);
    display(g, -0.484, 2.27, -0.358, 2.67, texture(work[6].image), 0.15);
    display(
      g,
      1.499,
      2.005,
      -0.174,
      1.31,
      art("SOURCE", "#a799ff"),
      -0.56,
    ).scale.y = 1.85;
    keyboard(g, -0.345, 1.11, 0.45, 1.99);
    box(g, silver, 0.305, 0.114, 0.486, 1.12, 1.135, 0.39, 0.05);
    cyl(g, carbon, 0.187, 0.417, -1.624, 1.265, 0.338);
    mesh(
      g,
      new T.TorusGeometry(0.136, 0.029, 8, 28),
      silver,
      -1.438,
      1.27,
      0.34,
    );
  }
  function remote(g) {
    for (let j = -4; j <= 4; j++) {
      let h = 1.05 + 1.1 * (0.5 + 0.45 * Math.cos(4 * j)) + 1.27 * (j === 2);
      const x = j * 0.465;
      box(g, j % 2 ? blue : teal, 0.41, h, 0.38, x, h / 2, -1.13);
      const rows = [];
      for (let a = 0; a < Math.floor(h / 0.196); a++)
        rows.push([x, h - 0.124 - a * 0.196, -0.93, 0.301, 0.023, 0.021]);
      batch(g, amber, rows);
      if (j === 2) {
        cyl(g, silver, 0.176, 0.57, x, h + 0.23, -1.13, 0.035);
        cyl(g, gold, 0.015, 0.55, x, h + 0.67, -1.13);
      }
    }
    desk(g, bronze);
    laptop(g, -0.51, 1.08, 0.1, 0.215);
    display(
      g,
      1.315,
      1.945,
      0.03,
      1.076,
      art("DATA FLOW", "#87caff"),
      -0.38,
      gold,
    );
    for (let j = -1; j <= 1; j++)
      cyl(
        g,
        j === 0 ? pink : on,
        0.061,
        0.026,
        1.32 + j * 0.193,
        1.74,
        0.166 + j * 0.066,
      ).rotation.x = pi / 2;
  }
  function data(g) {
    const floor = [];
    for (let i = -5; i <= 5; i++) {
      floor.push([i * 0.38, 0.032, 0, 0.01, 0.01, 3]);
      floor.push([0, 0.032, i * 0.29, 3.82, 0.01, 0.01]);
    }
    batch(g, teal, floor);
    const drum = group(g, -1.677, 0.056, 0.51);
    for (let j = 0; j < 4; j++) {
      const y = 0.51 * j;
      lathe(drum, steel, [
        [0.03, y],
        [0.5, y],
        [0.557, y + 0.06],
        [0.557, y + 0.373],
        [0.52, y + 0.41],
        [0, y + 0.41],
      ]);
      cyl(drum, j === 3 ? teal : on, 0.511, 0.046, 0, y + 0.423, 0);
      box(drum, on, 0.158, 0.023, 0.014, 0, y + 0.228, 0.557);
    }
    for (let j = 0; j < 8; j++) {
      const y = 0.24 + 0.317 * j;
      box(g, carbon, 0.993, 0.292, 0.93, 1.72, y, 0.285, 0.04);
      box(g, steel, 0.927, 0.225, 0.012, 1.72, y, 0.76);
      box(g, ink, 0.607, 0.18, 0.025, 1.62, y, 0.78);
      for (let n = 0; n < 3; n++)
        box(
          g,
          (n + j) % 4 ? on : amber,
          0.041,
          0.075,
          0.024,
          1.967 + 0.057 * n,
          y + 0.018,
          0.782,
        );
    }
    box(g, teal, 2.855, 0.125, 1.5, 0.21, 0.885, -0.06);
    box(g, steel, 0.26, 2.11, 0.156, 0, 1.205, -0.502);
    display(g, -0.73, 2.52, -0.486, 2.05, art("DATA FLOW", "#5fffe2"), 0.23);
    display(
      g,
      0.936,
      2.582,
      -0.54,
      1.22,
      art("SQL / QA", "#75cbff"),
      -0.32,
    ).scale.y = 1.64;
    keyboard(g, 0.058, 0.989, 0.289);
    const paths = [];
    for (let i = 0; i < 3; i++) {
      const r = 1.075 + i * 0.16,
        curve = tube(
          g,
          teal,
          [
            [-1.55, 0.241, 0.67],
            [-1.05, 0.158, r],
            [0, 0.27, r + 0.07],
            [1.17, 0.123, r],
            [1.72, 0.274, 0.67],
          ],
          0.028,
        );
      paths.push([curve, mesh(g, new T.SphereGeometry(0.074, 9, 6), on)]);
    }
    paths.forEach(([, m]) => (m.userData.animate = true));
    return (t) =>
      paths.forEach(([c, m], j) =>
        c.getPoint((0.34 * t + j / 3) % 1, m.position),
      );
  }
  function trophy(p, x, y, z, s = 1, m = gold) {
    const g = group(p, x, y, z);
    g.scale.setScalar(s);
    lathe(g, ink, [
      [0, 0],
      [0.516, 0],
      [0.517, 0.15],
      [0.425, 0.224],
      [0.425, 0.46],
      [0.35, 0.49],
      [0, 0.49],
    ]);
    cyl(g, m, 0.516, 0.045, 0, 0.113, 0);
    lathe(g, m, [
      [0, 0.46],
      [0.4, 0.468],
      [0.401, 0.535],
      [0.211, 0.611],
      [0.117, 0.728],
      [0.072, 1.11],
      [0.126, 1.24],
      [0.25, 1.325],
      [0.414, 1.44],
      [0.545, 1.626],
      [0.584, 1.889],
      [0.6, 2.099],
      [0.652, 2.14],
      [0.657, 2.21],
      [0.608, 2.22],
      [0.564, 2.114],
      [0.51, 1.811],
      [0.431, 1.716],
      [0, 1.52],
    ]);
    for (const j of [0.58, 1.133, 1.269, 2.087])
      cyl(g, bronze, j > 2 ? 0.614 : j < 1 ? 0.32 : 0.171, 0.041, 0, j, 0);
    for (const a of [-1, 1])
      tube(
        g,
        m,
        [
          [a * 0.51, 1.92, 0],
          [a * 0.804, 2.019, 0],
          [a * 0.86, 1.812, 0],
          [a * 0.682, 1.521, 0],
          [a * 0.346, 1.393, 0],
        ],
        0.049,
      );
    box(g, m, 0.47, 0.18, 0.053, 0, 0.322, 0.404);
    cyl(g, bronze, 0.202, 0.023, 0, 1.795, 0.566).rotation.x = pi / 2;
    cyl(g, m, 0.172, 0.025, 0, 1.795, 0.58).rotation.x = pi / 2;
    return g;
  }
  function srinathon(g) {
    for (let s of [-1, 1]) {
      const photo = HACKATHONS_DATA.flagshipEvent.photos[s === -1 ? 0 : 1];
      const frame = group(g, s * 1.034, 1.989, -0.881);
      frame.rotation.y = -s * 0.255;
      box(frame, bronze, 1.82, 2.36, 0.09, 0, 0, 0);
      box(frame, cream, 1.76, 2.28, 0.03, 0, 0, 0.057);
      panel(frame, texture(photo.img), 1.63, 2.175, 0, 0, 0.082);
      trophy(g, s * 0.892, 0.025, 0.783, 1.027).rotation.y = s * 0.091;
    }
  }
  function design(g) {
    desk(g, violet);
    display(
      g,
      -0.372,
      2.094,
      -0.421,
      2.738,
      art("INTERFACE", "#ff889c"),
      0.216,
      pink,
    );
    trophy(g, 1.403, 1.062, 0.15, 0.724, silver);
    const swatches = [
      pink,
      mat(0xf08f5b),
      violet,
      mat(0xc692f9),
      mat(0x57ded8),
    ];
    swatches.forEach((m, i) => {
      const q = group(g, -1.35 + 0.3 * i, 1.103 + i * 0.034, 0.4);
      q.rotation.y = i * -0.22;
      box(q, paper, 0.51, 0.043, 1.03, 0, 0, 0);
      box(q, m, 0.48, 0.028, 0.754, 0, 0.03, -0.114);
    });
    cyl(g, silver, 0.056, 1.296, 0.413, 1.137, 0.4).rotation.z = -1.182;
  }
  function unfold(g) {
    const knot = mesh(
      g,
      new T.TorusKnotGeometry(0.928, 0.217, 152, 16, 2, 3),
      silver,
      0,
      1.864,
      0,
    );
    const core = mesh(
      g,
      new T.IcosahedronGeometry(0.57, 0),
      violet,
      0,
      1.845,
      0,
    );
    for (let j = 0; j < 3; j++) {
      const m = mesh(
        g,
        new T.TorusGeometry(1.561 + 0.16 * j, 0.034, 9, 80),
        j === 1 ? violet : mat(0xb08bff, -1),
        0,
        1.826,
        0,
      );
      m.rotation.set(0.36 * j, 0.7 * j - 0.6, 0);
    }
    cyl(g, violet, 1.64, 0.144, 0, 0.085, 0);
    cyl(g, ink, 1.58, 0.099, 0, 0.208, 0);
    knot.userData.animate = core.userData.animate = true;
    return (t) => {
      knot.rotation.y = 0.31 * t;
      core.rotation.x = -0.75 * t;
    };
  }
  function iste(g) {
    cyl(g, bronze, 2, 0.168, 0, 0.098, 0);
    cyl(g, ink, 1.94, 0.128, 0, 0.222, 0);
    display(
      g,
      -0.164,
      2.187,
      -0.793,
      3.376,
      art("PITCH", "#ffab48"),
      0.075,
      bronze,
    );
    const stand = group(g, -0.824, 0.261, 0.67);
    stand.rotation.y = 0.224;
    box(stand, wood, 1, 0.14, 0.82, 0, 0.07, 0);
    box(stand, wood, 0.758, 1.346, 0.62, 0, 0.797, 0);
    box(stand, bronze, 1.164, 0.114, 0.869, 0, 1.478, 0).rotation.x = 0.18;
    tube(stand, silver, [
      [-0.39, 1.456, -0.27],
      [-0.39, 1.883, -0.378],
      [-0.38, 1.984, -0.615],
    ]);
    trophy(g, 0.913, 0.29, 0.485, 0.74, silver);
  }
  // Collapse the static pieces of each miniature into one draw per shared material.
  // The animated knot, signal beads and instanced keys retain independent transforms.
  function consolidate(root) {
    root.updateMatrixWorld(true);
    const buckets = new Map(),
      keep = new Set(geometry.values());
    root.traverse((o) => {
      if (
        !o.isMesh ||
        o.isInstancedMesh ||
        o.userData.animate ||
        Array.isArray(o.material)
      )
        return;
      if (!buckets.has(o.material)) buckets.set(o.material, []);
      buckets.get(o.material).push(o);
    });
    for (const [material, parts] of buckets) {
      if (parts.length < 2) continue;
      const transformed = parts.map((o) => {
        const g = o.geometry.index
          ? o.geometry.toNonIndexed()
          : o.geometry.clone();
        return g.applyMatrix4(o.matrixWorld);
      });
      const joined = mergeGeometries(transformed);
      for (const g of transformed) g.dispose();
      if (!joined) continue;
      for (const part of parts) {
        part.removeFromParent();
        if (!keep.has(part.geometry)) part.geometry.dispose();
      }
      mesh(root, joined, material, 0, 0, 0);
    }
  }
  const make = [
    school,
    campus,
    developer,
    remote,
    data,
    srinathon,
    design,
    unfold,
    iste,
  ];
  let recent = -1,
    old = -1,
    born = 0;
  return {
    current: () => sets.get(recent)?.g,
    update(id, state, t, side) {
      if (id < 0) {
        sets.forEach((a) => (a.g.visible = false));
        old = recent = -1;
        return 1;
      }
      if (!sets.has(id)) {
        const g = group(scene);
        const animate = make[id](g);
        consolidate(g);
        sets.set(id, { g, animate });
      }
      if (recent !== id) {
        // During chapter wipes both framebuffers draw in one tick. Do not
        // restart a milestone exchange on every pass through the shared scene.
        old = state.transition || id < 5 !== recent < 5 ? -1 : recent;
        recent = id;
        born = t;
      }
      const x = old < 0 ? 1 : Math.min(1, (t - born) / 0.92),
        dir = recent > old ? 1 : -1;
      sets.forEach(({ g, animate }, k) => {
        g.visible = k === id || (k === old && x < 0.52);
        if (!g.visible) return;
        const incoming = k === id;
        const w = incoming
          ? Math.min(1, Math.max(0, (x - 0.13) / 0.87))
          : 1 - T.MathUtils.smoothstep(x, 0, 0.52);
        const v = incoming ? (1 - w) ** 3 : 1 - w;
        const rot = v * dir * (incoming ? -1 : 1);
        g.scale.setScalar(Math.max(0.0001, 1 - v) * 0.975);
        g.position.x = rot * (1 - v) * 5.65;
        g.position.y = -v * 0.052;
        g.rotation.y =
          0.135 * Math.sin(0.36 * t) +
          state.x * 0.27 +
          side * 1.26 +
          rot * 1.31;
        animate?.(t);
      });
      return x;
    },
  };
}

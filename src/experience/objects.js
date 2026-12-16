import { surface } from "./surface";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { work } from "./data";
import { HACKATHONS_DATA } from "../data/portfolioData";
import react from "../assets/skills/react.svg";
import node from "../assets/skills/nodejs-icon.svg";
import db from "../assets/skills/postgresql.svg";
import rtc from "../assets/skills/webrtc.svg";
import linux from "../assets/skills/linux-tux.svg";

export function createObjects(scene, load) {
  const make = (color, metalness = 0.16, roughness = 0.46) =>
    surface({ color, metalness, roughness });
  const aluminium = make(0xaaa9a9, 0.59, 0.27),
    edge = make(0xe9e8e2, 0.35, 0.34),
    ink = make(0x161619),
    carbon = make(0x414145, 0.42),
    red = surface({ color: 0xed4054 }, true),
    light = surface({ color: 0xf9f6f0 }, true);
  const geometry = new Map();
  const group = (parent, x = 0, y = 0, z = 0) => {
    let g = new T.Group();
    parent.add(g);
    g.position.set(x, y, z);
    return g;
  };
  function mesh(g, geo, m, x, y, z) {
    let obj = new T.Mesh(geo, m);
    g.add(obj);
    obj.position.set(x, y, z);
    obj.receiveShadow = obj.castShadow =
      !m.isMeshBasicMaterial && !m.isShaderMaterial;
    return obj;
  }
  function block(g, m, w, h, d, x, y, z, r = 0) {
    const key = [w, h, d, r].join("/");
    if (!geometry.has(key))
      geometry.set(
        key,
        r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      );
    return mesh(g, geometry.get(key), m, x, y, z);
  }
  function screen(g, src, w, h, x, y, z) {
    const mat = new T.ShaderMaterial({
      uniforms: { pic: { value: load(src) } },
      vertexShader:
        "varying vec2 coord;void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "uniform sampler2D pic;varying vec2 coord;void main(){vec4 tex=texture2D(pic,coord);if(tex.a<.35)discard;gl_FragColor=vec4(tex.rgb,1.);}",
    });
    return mesh(g, new T.PlaneGeometry(w, h), mat, x, y, z);
  }
  function batched(g, m, dims, list) {
    const shape = new T.BoxGeometry(...dims),
      batch = new T.InstancedMesh(shape, m, list.length);
    list.forEach(([x, y, z], i) =>
      batch.setMatrixAt(i, new T.Matrix4().makeTranslation(x, y, z)),
    );
    batch.castShadow = true;
    g.add(batch);
  }
  function rack(g, x, y, z) {
    const tower = group(g, x, y, z);
    block(tower, carbon, 0.77, 1.44, 0.71, 0, 0.72, 0, 0.045);
    for (let i = 0; i < 5; i++) {
      const h = 0.19 + i * 0.265;
      block(tower, aluminium, 0.69, 0.218, 0.06, 0, h, 0.37, 0.017);
      block(tower, ink, 0.43, 0.08, 0.02, -0.075, h, 0.406);
      block(tower, i === 1 ? red : light, 0.043, 0.042, 0.021, 0.233, h, 0.406);
    }
    return tower;
  }
  function cylinder(g, m, x, y, z, r, h) {
    return mesh(g, new T.CylinderGeometry(r, r, h, 42), m, x, y, z);
  }
  function database(g, x, y, z) {
    const drum = group(g, x, y, z);
    for (let a = 0; a < 4; a++) {
      cylinder(drum, ink, 0, a * 0.352 + 0.147, 0, 0.383, 0.344);
      cylinder(
        drum,
        a === 3 ? edge : aluminium,
        0,
        a * 0.352 + 0.185,
        0,
        0.44,
        0.282,
      );
      block(
        drum,
        a === 3 ? red : light,
        0.12,
        0.046,
        0.03,
        0,
        a * 0.352 + 0.18,
        0.438,
      );
    }
    return drum;
  }
  const ledgers = [];
  function circuit(g, waypoints) {
    const path = new T.CatmullRomCurve3(
      waypoints.map((x) => new T.Vector3(...x)),
      false,
      "centripetal",
    );
    mesh(g, new T.TubeGeometry(path, 42, 0.021, 6, false), aluminium, 0, 0, 0);
    const dot = mesh(g, new T.SphereGeometry(0.059, 10, 7), red, 0, 0, 0);
    ledgers.push({ path, dot, g });
  }
  function studio(g) {
    const desk = group(g);
    block(desk, aluminium, 3.86, 0.135, 1.82, 0, 0.91, 0, 0.052);
    for (const x of [-1.56, 1.56])
      block(desk, carbon, 0.125, 0.9, 1.55, x, 0.455, 0, 0.045);
    const monitor = group(desk, -0.43, 1, -0.3);
    block(monitor, edge, 1.04, 0.073, 0.64, 0, 0.047, 0, 0.027);
    block(monitor, aluminium, 0.4, 0.89, 0.12, 0, 0.495, -0.1, 0.035);
    block(monitor, aluminium, 2.61, 1.76, 0.115, 0, 1.38, 0.022, 0.054);
    block(monitor, ink, 2.566, 1.72, 0.048, 0, 1.38, 0.071, 0.023);
    const display = screen(
      monitor,
      work[0].image,
      2.434,
      1.592,
      0,
      1.38,
      0.101,
    );
    block(desk, ink, 1.96, 0.072, 0.6, -0.43, 1.028, 0.45, 0.029);
    const caps = [];
    for (let i = 0; i < 14; i++)
      for (let j = 0; j < 4; j++)
        if (j !== 3 || i < 4 || i > 9)
          caps.push([-0.43 + (i - 6.5) * 0.132, 1.095, 0.25 + j * 0.132]);
    batched(desk, edge, [0.118, 0.058, 0.118], caps);
    block(desk, edge, 0.77, 0.059, 0.118, -0.43, 1.095, 0.646, 0.015);
    block(desk, aluminium, 0.241, 0.107, 0.372, 0.827, 1.037, 0.446, 0.051);
    const gear = [
      rack(desk, 1.35, 0.98, -0.33),
      database(desk, 1.35, 0.98, -0.33),
    ];
    const panel = group(desk, 1.35, 1.02, -0.33);
    block(panel, carbon, 0.71, 1.45, 0.38, 0, 0.725, 0, 0.044);
    const badge = screen(panel, react, 0.46, 0.46, 0, 1.13, 0.193);
    for (let a = 0; a < 6; a++)
      block(
        panel,
        a === 0 ? red : ink,
        0.48,
        0.032,
        0.012,
        0,
        0.236 + a * 0.102,
        0.194,
      );
    const link = group(desk);
    circuit(link, [
      [0.76, 2.15, -0.23],
      [1.02, 2.73, -0.19],
      [1.57, 2.4, -0.16],
      [1.61, 1.34, 0.11],
      [0.67, 1.14, 0.23],
    ]);
    circuit(link, [
      [0.51, 1.08, 0.61],
      [1.61, 1.11, 0.48],
      [1.8, 1.98, -0.23],
      [1.6, 2.04, -0.28],
    ]);
    const icons = [react, node, db, rtc, linux];
    let previous = -1;
    return (layer, dt) => {
      if (previous !== layer) {
        display.material.uniforms.pic.value = load(
          work[[0, 4, 8, 1, 5][layer]].image,
        );
        badge.material.uniforms.pic.value = load(icons[layer]);
        previous = layer;
      }
      gear[0].visible = layer === 1;
      gear[1].visible = layer === 2 || layer === 4;
      panel.visible = !gear.some((x) => x.visible);
      link.visible = layer >= 3;
      const k = 1 - Math.exp(-dt * 7.2);
      monitor.position.z +=
        ((layer === 0 ? -0.13 : -0.55) - monitor.position.z) * k;
      monitor.rotation.y +=
        ((layer === 0 ? 0.1 : 0.29) - monitor.rotation.y) * k;
      for (const item of [...gear, panel]) {
        item.position.z += ((layer === 0 ? -0.34 : 0.26) - item.position.z) * k;
        item.rotation.y = -0.25;
      }
    };
  }
  function campus(g) {
    const wings = [];
    for (const i of [-1, 0, 1]) {
      const wing = group(g, i * 1.26, 0, i === 0 ? 0.38 : 0);
      block(wing, aluminium, 1.25, 2.42, 1.64, 0, 1.21, 0, 0.019);
      block(wing, edge, 1.34, 0.091, 1.73, 0, 2.42, 0);
      const windows = [];
      for (let row = 0; row < 4; row++)
        for (let col = -1; col <= 1; col++)
          windows.push([col * 0.355, 0.83 + row * 0.433, 0.825]);
      batched(wing, carbon, [0.245, 0.3, 0.045], windows);
      for (let n = 0; n < 5; n++)
        block(wing, edge, 1.27, 0.055, 1.706, 0, 0.61 + n * 0.424, 0);
      block(wing, ink, 0.473, 0.56, 0.087, 0, 0.28, 0.816);
      wings.push(wing);
    }
    const pole = group(wings[1], 0, 2.48, 0);
    cylinder(pole, edge, 0, 0.35, 0, 0.014, 0.72);
    block(pole, red, 0.42, 0.225, 0.02, 0.2, 0.576, 0);
    return (job) =>
      wings.forEach(
        (wing, j) =>
          (wing.scale.y =
            (job ? 0.95 : 0.73) * (j === 1 ? 1 : 0.73 + j * 0.065)),
      );
  }
  function dataCentre(g) {
    const pair = [rack(g, -1.27, 0.03, -0.2), database(g, 1.16, 0.03, -0.2)];
    pair[0].scale.setScalar(1.68);
    pair[1].scale.setScalar(1.62);
    pair[0].rotation.y = 0.3;
    for (let i = 0; i < 3; i++) {
      const h = 0.74 + i * 0.6;
      circuit(g, [
        [-1, h, 0.12],
        [-0.55, h, 0.51],
        [0.06, h + 0.43, 0.39],
        [0.45, h + 0.13, 0.39],
        [1.32, h, 0.27],
      ]);
    }
    return () => {};
  }
  function honours(g) {
    HACKATHONS_DATA.flagshipEvent.photos.forEach(({ img }, i) => {
      const frame = group(g, i ? 0.966 : -0.817, 0, i ? 0.01 : -0.33);
      const h = i ? 2.13 : 2.61,
        w = h * 0.751;
      frame.rotation.y = i ? -0.32 : 0.247;
      block(
        frame,
        aluminium,
        w + 0.15,
        h + 0.15,
        0.1,
        0,
        h / 2 + 0.197,
        0,
        0.024,
      );
      block(frame, ink, w + 0.106, h + 0.105, 0.052, 0, h / 2 + 0.197, 0.043);
      screen(frame, img, w, h, 0, h / 2 + 0.199, 0.075);
      block(frame, carbon, w * 0.8, 0.171, 0.46, 0, 0.087, 0, 0.02);
    });
    const cup = group(g, 0.185, 0.017, 1.09);
    block(cup, ink, 0.835, 0.563, 0.764, 0, 0.282, 0, 0.032);
    block(cup, aluminium, 0.613, 0.252, 0.033, 0, 0.302, 0.389, 0.012);
    const bowl = [
      [0, 0.53],
      [0.322, 0.54],
      [0.328, 0.613],
      [0.118, 0.64],
      [0.069, 1.021],
      [0.279, 1.145],
      [0.416, 1.46],
      [0.431, 1.685],
      [0.378, 1.67],
      [0.337, 1.453],
      [0.2, 1.22],
      [0, 1.14],
    ];
    mesh(
      cup,
      new T.LatheGeometry(
        bowl.map((p) => new T.Vector2(...p)),
        64,
      ),
      edge,
      0,
      0,
      0,
    );
    for (const x of [-0.398, 0.398])
      mesh(
        cup,
        new T.TorusGeometry(0.211, 0.032, 8, 36),
        aluminium,
        x,
        1.387,
        0,
      );
    return () => {};
  }
  const makers = { studio, campus, dataCentre, honours },
    sets = new Map();
  let previous = "",
    phase = 0;
  return {
    update(i, state, dt, t, side, phone) {
      const key =
        i === 2
          ? "studio"
          : i === 5
            ? "honours"
            : i === 4
              ? state.job < 2
                ? "campus"
                : state.job === 4
                  ? "dataCentre"
                  : "studio"
              : "";
      sets.forEach(({ root }, name) => (root.visible = name === key));
      if (!key) return;
      if (!sets.has(key)) {
        const root = group(scene);
        sets.set(key, { root, animate: makers[key](root) });
      }
      const { root, animate } = sets.get(key);
      const number = i === 2 ? state.layer : state.job;
      if (previous !== key + number) {
        phase = 1;
        previous = key + number;
      }
      phase *= Math.exp(-dt * 6);
      root.rotation.y =
        side * 1.08 +
        state.x * 0.55 +
        Math.sin(t * 0.53) * 0.071 -
        0.216 +
        phase * 0.56;
      root.scale.setScalar((phone ? 1.13 : 1) * (1 - phase * 0.13));
      animate(
        i === 4 && key === "studio" ? (state.job === 2 ? 2 : 0) : number,
        dt,
      );
      for (const { path, dot } of ledgers)
        path.getPointAt((t * 0.54) % 1, dot.position);
    },
  };
}

import * as T from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { FontLoader } from "three/addons/loaders/FontLoader.js";
import bold from "three/examples/fonts/helvetiker_bold.typeface.json";
import { SHIYAB_GLYPHS } from "./glyphs";
import { createObjects } from "./objects";
const font = new FontLoader().parse(bold);
const PI = Math.PI;

import { surface } from "./surface";
const standard = (color, options = {}) =>
  surface({ color, roughness: 0.56, metalness: 0.14, ...options });
function rimWord(label, group, cache) {
  const win = label === "FIRST PLACE",
    hero = label === "SHIYAB",
    front = win
      ? standard(0xfac76c, {
          metalness: 0.74,
          roughness: 0.26,
          emissive: 0x56300a,
        })
      : label === "STELLAPPS" || label === "CONTACT"
        ? standard(0xc7d5dc, { metalness: 0.7, roughness: 0.27 })
        : standard(0xffffff, { roughness: 0.36, emissive: 0x707072 }),
    edge = standard(win ? 0x99572d : 0x76767a, {
      roughness: 0.42,
      metalness: 0.34,
    });
  const letters = [...label].map((ch, i) => {
    const key = hero ? "hero" + ch : ch;
    if (!cache.has(key)) {
      let shapes;
      if (hero) {
        const path = new SVGLoader().parse(
          '<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="' +
            SHIYAB_GLYPHS[i][1] +
            '"/></svg>',
        ).paths[0];
        shapes = SVGLoader.createShapes(path);
      } else if (ch !== " ") shapes = font.generateShapes(ch, 1);
      if (!shapes) return { w: 0.28 };
      const scale = hero ? 160 : 1;
      const g = new T.ExtrudeGeometry(shapes, {
        depth: scale * 0.225,
        bevelEnabled: true,
        bevelSize: scale * 0.007,
        bevelThickness: scale * 0.008,
        bevelSegments: 2,
        curveSegments: 7,
      });
      if (hero) g.rotateX(PI);
      g.computeBoundingBox();
      const size = g.boundingBox.getSize(new T.Vector3());
      g.center();
      g.scale((hero ? 1 : 0.755) / size.y, 1 / size.y, 1 / size.y);
      cache.set(key, { g, w: (size.x / size.y) * (hero ? 1 : 0.755) });
    }
    return cache.get(key);
  });
  const gap = hero ? 0.098 : 0.075,
    advance = letters.reduce((acc, x) => acc + x.w + gap, 0) - gap;
  const height = Math.min(hero ? 0.735 : 0.61, 4.58 / advance);
  const spread = hero ? 1.16 : 1.02;
  let cursor = -advance / 2;
  for (const letter of letters) {
    const a = ((cursor + letter.w / 2) * height * spread) / 2.83;
    cursor += letter.w + gap;
    if (!letter.g) continue;
    const mesh = new T.Mesh(letter.g, [front, edge]);
    mesh.position.set(
      2.83 * Math.sin(a),
      height * 0.5 + 0.012,
      2.83 * Math.cos(a),
    );
    mesh.rotation.y = a;
    mesh.scale.set(height * spread, height, height * 1.35);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
}
function room() {
  const vertices = [];
  function line(x, y, z, a, b, c) {
    vertices.push(x, y, z, a, b, c);
  }
  for (let i = -8; i <= 8; i++) {
    const x = i * 0.72;
    line(x, -1.48, -6, x, -1.48, 5);
    line(x, 3.48, -6, x, 3.48, 5);
    line(x, -1.48, -6, x, 3.48, -6);
  }
  for (let z = -6; z <= 5; z += 1.28) {
    for (const y of [-1.48, 3.48]) line(-5.76, y, z, 5.76, y, z);
    for (const x of [-5.76, 5.76]) line(x, -1.48, z, x, 3.48, z);
  }
  for (let i = 1; i < 6; i++) {
    const y = -1.48 + i * 0.826;
    line(-5.76, y, -6, 5.76, y, -6);
    for (const x of [-5.76, 5.76]) line(x, y, -6, x, y, 5);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  return new T.LineSegments(
    g,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        "varying vec3 roomPos;void main(){roomPos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      uniforms: { tone: { value: new T.Color() }, intensity: { value: 1 } },
      fragmentShader: `uniform vec3 tone;uniform float intensity;varying vec3 roomPos;void main(){
      float a=1.-smoothstep(-4.,4.8,roomPos.z);
      gl_FragColor=vec4(tone,(.055+a*.18)*intensity);
    }`,
    }),
  );
}
// Relief coordinates are in photograph space. The projection is compensated at rest.
function portrait(scene, load) {
  const geo = new T.PlaneGeometry(1, 1, 86, 94);
  const mat = new T.ShaderMaterial({
    uniforms: {
      face: { value: null },
      clock: { value: 0 },
      hand: { value: new T.Vector2() },
      edge: { value: 0 },
    },
    vertexShader: `
  varying vec2 v;varying float z;
  uniform sampler2D face;
  void main(){
    v=uv;
    float l=textureLod(face,v,2.).r;
    float head=1.-smoothstep(.035,.335,length((v-vec2(.5,.645))*vec2(1.22,.92)));
    float chin=1.-smoothstep(0.,.145,length((v-vec2(.52,.472))*vec2(1.,1.08)));
    z=.069*head+.031*chin+.017*l;
    vec3 p=vec3(position.xy*(1.-z*.205),z);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`,
    fragmentShader: `
  varying vec2 v;varying float z;
  uniform sampler2D face;uniform vec2 hand;uniform float clock;
  float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
  void main(){
    float lum=texture2D(face,v).r;
    float border=1.-smoothstep(.38,.501,abs(v.x-.5));
    float base=smoothstep(.0,.068,v.y-.37*pow(v.x-.5,2.));
    float mask=smoothstep(.009,.061,lum)*border*base;
    float grain=noise(floor(gl_FragCoord.xy*.79));
    if(mask<grain*.89+.04)discard;
    float dots=1.-smoothstep(.15,.48,length(fract(gl_FragCoord.xy/2.85)-.5));
    float l=pow(lum,.73)*1.07;
    float print=mix(l,smoothstep(grain-.13,grain+.07,l),.33);
    float shine=.16*exp(-abs(v.x-.68-hand.x*.63)*12.);
    vec3 c=vec3(.993,.992,.975)*(print*(.84+.24*dots)+z*.52+lum*shine);
    gl_FragColor=vec4(c,1.);
  }`,
  });
  const mesh = new T.Mesh(geo, mat);
  mesh.position.z = 0.21;
  scene.add(mesh);
  // Peripheral points registered to the very same texture as the relief.
  const positions = new Float32Array(18000 * 3);
  for (let i = 0; i < 18000; i++) {
    positions[3 * i] = ((i * 0.75487766) % 1) - 0.5;
    positions[3 * i + 1] = ((i * 0.56984029) % 1) - 0.5;
    positions[3 * i + 2] = (i * 0.413713) % 1;
  }
  const dust = new T.BufferGeometry();
  dust.setAttribute("position", new T.BufferAttribute(positions, 3));
  const dotMat = new T.ShaderMaterial({
    uniforms: mat.uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: `uniform sampler2D face;uniform float clock;varying float a;
 void main(){
 vec2 uv0=position.xy+.5;
 float l=textureLod(face,uv0,0.).r;
 float r=position.z;
 float fringe=smoothstep(.7,1.,r)*.029;
 vec2 q=position.xy+fringe*vec2(sin(uv0.y*553.+clock),cos(uv0.x*983.+clock));
 a=smoothstep(.04,.57,l)*smoothstep(.0,.11,uv0.y)*(1.-smoothstep(.39,.49,abs(q.x)));
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q,.106+fringe,1.);
 gl_PointSize=1.+1.28*r;
 }`,
    fragmentShader:
      "varying float a;void main(){gl_FragColor=vec4(vec3(1.),a*(1.-smoothstep(.11,.5,length(gl_PointCoord-.5))));}",
  });
  mesh.add(new T.Points(dust, dotMat));
  let ready = 0;
  return (state, dt, t, side) => {
    const id = Math.min(
      15,
      Math.round(Math.max(0, Math.abs(state.x) - 0.025) * 31),
    );
    const get = (i) =>
      load("/shiyab/" + String(i + 1).padStart(2, "0") + ".webp");
    const tex = get(id);
    if (tex.image) ready = id;
    mat.uniforms.face.value = get(ready);
    mat.uniforms.hand.value.set(state.x, state.y);
    mat.uniforms.clock.value = t * 0.52;
    mesh.rotation.y = state.x * 0.24 + side * 0.4;
    mesh.rotation.x = -0.116 + state.y * 0.042;
    mesh.position.y = 0.5;
    mesh.scale.x = (state.x < -0.014 ? -1 : 1) * mesh.scale.y;
  };
}
export function createStage(load) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(30, 1, 0.1, 75);
  scene.background = new T.Color(0x0a0a0b);
  const grid = room();
  scene.add(grid);
  const stage = new T.Group();
  scene.add(stage);
  const lathe = (path, material) => {
    const mesh = new T.Mesh(
      new T.LatheGeometry(
        path.map((x) => new T.Vector2(...x)),
        160,
      ),
      material,
    );
    mesh.receiveShadow = true;
    stage.add(mesh);
    return mesh;
  };
  const plinth = lathe(
    [
      [0, -0.23],
      [3.1, -0.23],
      [3.143, -0.2],
      [3.15, -0.18],
      [3.15, -0.022],
      [3.136, -0.007],
      [3.1, -0.003],
      [0, -0.003],
    ],
    standard(0x39393c, { metalness: 0.36, roughness: 0.44 }),
  );
  const trim = lathe(
    [
      [3.147, -0.019],
      [3.145, -0.009],
      [3.128, 0.002],
      [3.106, 0],
    ],
    standard(0x5b5b60),
  );
  const floor = lathe(
    [
      [3.115, 0],
      [0, 0],
    ],
    standard(0x0c0c0e, { roughness: 0.85 }),
  );
  const dark = new T.Mesh(
    new T.PlaneGeometry(5.44, 3.54),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        "varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "varying vec2 q;void main(){gl_FragColor=vec4(0.,0.,0.,.86*(1.-smoothstep(.05,.5,distance(q,vec2(.5)))));}",
    }),
  );
  dark.rotation.x = -PI / 2;
  dark.position.set(0, 0.008, 0.21);
  scene.add(dark);
  const key = new T.DirectionalLight(0xfff8f0, 2.65);
  key.position.set(-3, 6.4, 4.2);
  key.castShadow = true;
  Object.assign(key.shadow.camera, {
    left: -4,
    right: 4,
    top: 4,
    bottom: -4,
    near: 0.1,
    far: 18,
  });
  key.shadow.mapSize.set(640, 640);
  key.shadow.bias = -0.00035;
  key.shadow.normalBias = 0.011;
  const rim = new T.DirectionalLight(0xe7efff, 2.2);
  rim.position.set(3, 3, -4);
  scene.add(key, rim, new T.HemisphereLight(0xfefefe, 0xc2c0bd, 1.21));
  const cache = new Map(),
    titles = [
      "SHIYAB",
      "",
      "ENGINEERING",
      "",
      "EXPERIENCE",
      "AWARDS",
      "CONTACT",
      "PCMC",
      "YENEPOYA",
      "SUPRMENTR",
      "EVOLBIZ",
      "STELLAPPS",
      "FIRST PLACE",
      "UI DESIGN",
      "UNFOLD",
      "ISTE",
    ];
  const words = titles.map((text) => {
    const g = new T.Group();
    stage.add(g);
    if (text && text === "SHIYAB") rimWord(text, g, cache);
    return g;
  });
  const bust = new T.Group();
  scene.add(bust);
  const turn = portrait(bust, load);
  const pieces = createObjects(scene, load);
  // Studio strips and softboxes in an equirectangular reflection map.
  const studio = document.createElement("canvas");
  studio.width = 512;
  studio.height = 256;
  const c = studio.getContext("2d");
  c.fillStyle = "#151621";
  c.fillRect(0, 0, 512, 256);
  for (let [x, y, w, h, color] of [
    [0, 54, 512, 28, "#494753"],
    [135, 0, 155, 88, "#d9d6d0"],
    [37, 36, 24, 105, "white"],
    [71, 44, 5, 85, "#9cb4da"],
    [402, 39, 32, 110, "white"],
    [292, 70, 13, 70, "#abccff"],
    [325, 56, 7, 95, "#f6efce"],
    [454, 77, 5, 93, "white"],
    [178, 100, 63, 40, "#77787d"],
    [389, 165, 101, 50, "#444754"],
  ]) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  const env = new T.CanvasTexture(studio);
  env.colorSpace = T.SRGBColorSpace;
  env.mapping = T.EquirectangularReflectionMapping;
  const kick = new T.PointLight(0x32ffdd, 0, 9, 1.65);
  kick.position.set(2.9, 1.4, 2.6);
  const top = new T.SpotLight(0xffb354, 0, 11, 0.72, 0.74, 1.4);
  top.position.set(-1, 5.7, -0.14);
  scene.add(kick, top, top.target);
  const palette = [
    [0x131510, 0xffb259, 0x477f49],
    [0x101a17, 0xffcf82, 0x67ad8d],
    [0x080e20, 0x7b52ff, 0x268dff],
    [0x0a1020, 0xff9c4f, 0x3971ed],
    [0x041314, 0x11f7e4, 0x208bff],
    [0x200710, 0xffbd51, 0xfe2548],
    [0x1d0b1b, 0xfa64ab, 0xad86ff],
    [0x110929, 0x7646ff, 0xa968ff],
    [0x1b0f08, 0xe28a35, 0xffc465],
  ];
  const target = new T.Color(),
    tint = new T.Color(),
    wash = new T.Color();
  let born;
  const hotspotCoordinates = [
      [-1.677, 1.2, 0.65],
      [-0.73, 2.52, -0.486],
      [1.17, 2.39, -0.26],
    ].map((v) => new T.Vector3(...v)),
    projection = new T.Vector3();
  let prior = -1,
    was = -1;
  function render(i, state, dt, t, w, h, side) {
    const aspect = w / h,
      phone = aspect < 0.91;
    const id = i === 4 ? state.job : i === 5 ? 5 + state.award : -1;
    const custom = id >= 0,
      lit = state.light;
    const phase = pieces.update(id, state, t, side);
    if (id !== prior) {
      was = prior;
      prior = id;
    }
    state.phase = phase;
    const [bg, accent, reflect] =
      palette[id] ||
      (i === 2
        ? [0x03101b, 0x2185ff, 0x14dcc7]
        : [i === 6 ? 0x11060a : 0x09090a, 0xe32844, 0xe8152c]);
    const fade = phase >= 1 ? 1 : 1 - Math.pow(1 - phase, 4);
    tint.setHex(accent);
    wash.setHex(reflect);
    scene.background.lerp(target.setHex(lit ? 0xebe8df : bg), fade);
    scene.environment = custom || i === 6 ? env : null;
    scene.environmentIntensity = custom ? 1.75 : 0.96;
    grid.material.uniforms.tone.value
      .setRGB(lit ? 0.11 : 0.32, lit ? 0.14 : 0.34, lit ? 0.17 : 0.36)
      .lerp(wash, 0.23);
    grid.material.uniforms.intensity.value = lit ? 0.68 : custom ? 0.69 : 1;
    kick.color.lerp(tint, fade);
    kick.intensity = custom ? 9 : i === 6 ? 13 : 1;
    top.intensity = custom ? 13 : 0;
    top.color.lerp(tint, fade);
    rim.color.lerp(custom || i === 6 ? wash : target.setHex(0xe7efff), fade);
    key.intensity = lit ? 1.65 : custom ? 2.24 : 2.65;
    rim.intensity = custom ? 2.8 : 2.2;
    trim.material.color
      .setHex(lit ? 0xb4a692 : 0x66666b)
      .lerp(tint, custom ? 0.69 : 0.18);
    floor.material.color.setHex(lit ? 0xa09fa1 : custom ? 0x181820 : 0x0c0c0e);
    floor.material.metalness = custom ? 0.61 : 0.15;
    floor.material.roughness = custom ? 0.34 : 0.76;
    plinth.material.color.setHex(lit ? 0x9c9691 : custom ? 0x29232c : 0x39393c);
    grid.scale.set(phone ? 1.1 : 0.735, phone ? 1 : 0.91, 1.24);
    const ratio = custom
      ? phone
        ? Math.min(0.91 * aspect, 0.468)
        : Math.min(0.485 * aspect, 0.864)
      : phone
        ? Math.min(0.93 * aspect, i === 6 ? 0.41 : 0.68)
        : Math.min(0.595 * aspect, 1.265);
    const radius = 3.15,
      dist = 14.6;
    const focal =
      (ratio * Math.sqrt(dist * dist - radius * radius)) / (2 * radius);
    const elevation =
      (custom
        ? 0.225 + 0.024 * Math.cos(id) + 0.1 * Math.sin(phase * PI)
        : phone
          ? 0.225
          : 0.165) +
      state.y * 0.044 +
      Math.abs(side) * 0.076;
    const centre = custom
      ? phone
        ? 0.407
        : 0.655
      : phone
        ? i === 6
          ? 0.369
          : 0.626
        : 0.638;
    camera.aspect = aspect;
    camera.fov = (2 * Math.atan(0.5 / focal) * 180) / PI;
    camera.position.set(
      state.x * 1.07 + side * 1.65,
      Math.sin(elevation) * dist,
      Math.cos(elevation) * dist - Math.abs(side) * 1.17,
    );
    camera.lookAt(0, 0, 0);
    camera.setViewOffset(w, h, 0, (0.5 - centre) * h, w, h);
    camera.updateProjectionMatrix();
    if (!key.shadow.autoUpdate && key.userData.last !== i) {
      key.userData.last = i;
      key.shadow.needsUpdate = true;
    }
    key.position.x = -3 + state.x * 2.8;
    born ??= t;
    stage.rotation.y =
      side * 1.48 +
      state.x * 0.14 +
      (custom ? 0 : 0.81) * Math.pow(Math.max(0, 1 - (t - born) / 1.2), 3);
    stage.visible = i !== 2;
    dark.visible = i !== 2;
    const active = custom ? 7 + id : i;
    words.forEach((g, k) => {
      const departing = custom && was >= 0 && k === 7 + was && phase < 0.38;
      g.visible = k === active || departing;
      if (!g.visible) return;
      if (!g.children.length && titles[k]) rimWord(titles[k], g, cache);
      const u = departing
        ? 1 - phase / 0.38
        : Math.min(1, Math.max(0, (phase - 0.24) / 0.76));
      const cut = departing ? 1 - u * u : (1 - u) ** 3;
      g.scale.y = Math.max(0.001, 1 - cut);
      g.rotation.y = cut * (id < was ? -1 : 1) * (departing ? 1 : -1) * 1.73;
      if (g.children.length && lit !== g.userData.light) {
        const [m] = g.children[0].material;
        if (!g.userData.base)
          g.userData.base = [m.color.clone(), m.emissive.clone()];
        const [base, e] = g.userData.base;
        m.color.copy(
          lit ? target.setHex(k === 12 ? 0x8c510c : 0x26232a) : base,
        );
        m.emissive.copy(lit ? target.setHex(0) : e);
        g.userData.light = lit;
      }
    });
    // Project the object centres into the same viewport as their keyboard equivalents.
    if (
      id === 4 &&
      state.page === 4 &&
      !state.transition &&
      t - (camera.userData.hitTime || 0) > 0.06
    ) {
      camera.userData.hitTime = t;
      camera.updateMatrixWorld();
      const group = pieces.current();
      group.updateMatrixWorld();
      const targets = document.querySelectorAll(".objectHit");
      hotspotCoordinates.forEach((anchor, j) => {
        if (!targets[j]) return;
        projection.copy(anchor).applyMatrix4(group.matrixWorld).project(camera);
        targets[j].style.transform =
          "translate3d(" +
          (((projection.x + 1) * w) / 2).toFixed(1) +
          "px," +
          (((1 - projection.y) * h) / 2).toFixed(1) +
          "px,0) translate(-50%,-50%)";
      });
    }
    if (
      custom &&
      !key.shadow.autoUpdate &&
      (key.userData.id !== id ||
        phase < 1 ||
        t - (key.userData.tick || 0) > 0.32)
    ) {
      key.userData.id = id;
      key.userData.tick = t;
      key.shadow.needsUpdate = true;
    }
    bust.visible = i === 0 || i === 6;
    if (bust.visible) {
      const scale = phone
        ? Math.min(5.55, ((i === 6 ? 0.286 : 0.326) * dist) / focal)
        : Math.min(3.96, (0.466 * dist) / focal);
      bust.scale.setScalar(scale * (i === 6 ? 0.88 : 1));
      bust.position.y = 0.012;
      bust.rotation.y = side * 0.48;
      turn(state, dt, t, side);
    }

    return { scene, camera };
  }
  function budget(level) {
    bust.children[0].children[0].geometry.setDrawRange(
      0,
      [7800, 12300, 18000][level],
    );
    key.shadow.autoUpdate = level === 2;
    key.shadow.needsUpdate = true;
  }
  return {
    scene,
    render,
    budget,
    dispose() {
      env.dispose();
      key.shadow.dispose();
    },
  };
}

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
  const hero = label === "SHIYAB",
    front = standard(0xffffff, { roughness: 0.36, emissive: 0x707072 }),
    edge = standard(0x76767a, { roughness: 0.42, metalness: 0.34 });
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
      fragmentShader: `varying vec3 roomPos;void main(){
      float a=1.-smoothstep(-4.,4.8,roomPos.z);
      gl_FragColor=vec4(vec3(.38,.39,.41),.075+a*.31);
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
    float print=mix(l,smoothstep(grain-.13,grain+.07,l),.48);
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
  lathe(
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
  lathe(
    [
      [3.147, -0.019],
      [3.145, -0.009],
      [3.128, 0.002],
      [3.106, 0],
    ],
    standard(0x5b5b60),
  );
  lathe(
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
    ];
  const words = titles.map((text) => {
    const g = new T.Group();
    stage.add(g);
    if (text) rimWord(text, g, cache);
    return g;
  });
  const bust = new T.Group();
  scene.add(bust);
  const turn = portrait(bust, load);
  const pieces = createObjects(scene, load);
  let born;
  function render(i, state, dt, t, w, h, side) {
    const aspect = w / h,
      phone = aspect < 0.91;
    grid.scale.set(phone ? 1.1 : 0.735, phone ? 1 : 0.91, 1.24);
    const ratio = phone
      ? Math.min(0.93 * aspect, 0.835)
      : Math.min(0.595 * aspect, 1.265);
    const radius = 3.15,
      dist = 14.6;
    const focal =
      (ratio * Math.sqrt(dist * dist - radius * radius)) / (2 * radius);
    const elevation =
      (phone ? 0.225 : 0.165) + state.y * 0.044 + Math.abs(side) * 0.076;
    const centre = phone ? 0.629 : 0.638;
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
      0.81 * Math.pow(Math.max(0, 1 - (t - born) / 1.2), 3);
    stage.visible = i !== 2;
    dark.visible = i !== 2;
    words.forEach((g, k) => (g.visible = k === i));
    bust.visible = i === 0 || i === 6;
    if (bust.visible) {
      const scale = phone
        ? Math.min(5.55, (0.339 * dist) / focal)
        : Math.min(3.96, (0.466 * dist) / focal);
      bust.scale.setScalar(scale * (i === 6 ? 0.88 : 1));
      bust.position.y = 0.012;
      bust.rotation.y = side * 0.48;
      turn(state, dt, t, side);
    }
    pieces.update(i, state, dt, t, side, phone);
    return { scene, camera };
  }
  function budget(level) {
    bust.children[0].children[0].geometry.setDrawRange(
      0,
      [7800, 12300, 18000][level],
    );
    key.shadow.autoUpdate = level !== 0;
    key.shadow.needsUpdate = true;
  }
  return {
    scene,
    render,
    budget,
    dispose() {
      key.shadow.dispose();
    },
  };
}

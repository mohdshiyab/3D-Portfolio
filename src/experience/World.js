import * as T from "three";
import { createTurntable } from "./turntable";
import studioPortrait from "../assets/photos/shiyab-color.webp";
import { createStage } from "./stage";
import { createFilm } from "./film";
import { work } from "./data";
const dotWipe = `
 uniform sampler2D previousFrame,nextFrame,stopped;
 uniform vec4 bounds;
 uniform float portraitSide,limitX,fade;
 uniform vec2 resolution;
 uniform float mixT,direction,spacing;
 varying vec2 coord;
 void main(){
   vec2 pixel=coord*resolution;
   vec2 cell=(floor(pixel/spacing)+.5)*spacing/resolution;
   float distanceToFront=(cell.x-.5)*direction+.085*(cell.y-.5);
   float radius=.77*smoothstep(-.44,.44,(mixT-.5)*2.12+distanceToFront);
   float dist=length(fract(pixel/spacing)-.5);
   float edge=.8/spacing;
   float mask=1.-smoothstep(radius-edge,radius+edge,dist);
   vec3 a=texture2D(previousFrame,coord).rgb;
   vec3 b=texture2D(nextFrame,coord).rgb;
   if(portraitSide!=0. && coord.x<limitX && coord.y>bounds.y){
     vec2 q=(coord-bounds.xy)/bounds.zw;
     vec3 portrait=vec3(0.);
     if(q.x>=0.&&q.x<=1.&&q.y<=1.)portrait=clamp((texture2D(stopped,q).rgb-.5)*1.075+.5,0.,1.);
     float mixAmt=smoothstep(0.,fade,q.y);
     if(portraitSide<0.)a=mix(a,portrait,mixAmt);
     else b=mix(b,portrait,mixAmt);
   }
   gl_FragColor=vec4(mix(a,b,mask),1.);
 }`;
export function start(canvas, failed) {
  const r = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.BasicShadowMap;
  r.debug.onShaderError = (_g, _p, v, f) => {
    console.error(_g.getShaderInfoLog(v), _g.getShaderInfoLog(f));
    failed();
  };
  let dead = false,
    broken = false,
    w,
    h,
    dpr = 1,
    first = true;
  let budget = 2,
    samples = 0,
    total = 0,
    lastShift = 0,
    loaded = 0,
    previousTheme = null,
    previous = -1,
    printed = -1,
    printedPage = -1,
    printedPool = null;
  // Lower the render budget only after a sustained run of late browser frames.
  // Hysteresis keeps quality from toggling on isolated slow frames or during drags.
  function quality(state, dt, t) {
    if (state.transition || state.drag || document.hidden || t - lastShift < 2)
      return;
    samples++;
    total += dt;
    if (samples < (state.page === 3 ? 18 : 36)) return;
    const average = total / samples;
    canvas.dataset.frameMs = (1000 * average).toFixed(1);
    const next =
      average > 0.026
        ? Math.max(0, budget - 1)
        : average < 0.018 && t - lastShift > 9
          ? Math.min(2, budget + 1)
          : budget;
    if (next !== budget) {
      budget = next;
      lastShift = t;
      size();
    }
    samples = 0;
    total = 0;
  }
  const loader = new T.TextureLoader(),
    maps = new Map();
  function load(src) {
    if (!maps.has(src)) {
      let tex;
      if (src.endsWith(".svg") || src.startsWith("data:image/svg")) {
        // SVGs with a viewBox and no intrinsic width cannot upload directly.
        const c = document.createElement("canvas");
        c.width = c.height = 192;
        tex = new T.CanvasTexture(c);
        const im = new Image(192, 192);
        im.onload = () => {
          if (!dead) {
            c.getContext("2d").drawImage(im, 0, 0, 192, 192);
            tex.needsUpdate = true;
          }
        };
        im.src = src;
      } else
        tex = loader.load(
          window.previewAssets?.[src] || src,
          (x) => {
            if (dead) x.dispose();
            else loaded++;
          },
          undefined,
          () => {
            tex.userData.error = true;
          },
        );
      tex.colorSpace = T.NoColorSpace;
      maps.set(src, tex);
    }
    return maps.get(src);
  }
  const initial = load(studioPortrait);
  const home=createTurntable(load);
  let stage;
  const film = createFilm(load);
  const screens = [0, 1].map(
    () => new T.WebGLRenderTarget(1, 1, { depthBuffer: true }),
  );
  const mixScene = new T.Scene(),
    ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2);
  // Snapshot only during a chapter wipe. The visible About player stays at the
  // original 620px and never goes through the lower-resolution render targets.
  const proof = document.createElement("canvas");
  proof.width = proof.height = 620;
  const print = new T.CanvasTexture(proof);
  let captured = null;
  function capture() {
    const face = document.querySelector(".turn");
    if (!face?.dataset.frame) return false;
    const b = face.getBoundingClientRect();
    if (!b.width || !b.height) return false;
    const box = face.parentElement.getBoundingClientRect();
    uniforms.bounds.value.set(
      b.x / w,
      1 - b.bottom / h,
      b.width / w,
      b.height / h,
    );
    uniforms.limitX.value = box.right / w;
    uniforms.fade.value = w / h < 0.91 ? 0.19 : 0.04;
    proof.getContext("2d").drawImage(face, 0, 0);
    print.needsUpdate = true;
    captured = face;
    return true;
  }
  const uniforms = {
    stopped: { value: print },
    portraitSide: { value: 0 },
    limitX: { value: 0 },
    fade: { value: 0.04 },
    bounds: { value: new T.Vector4() },
    previousFrame: { value: screens[0].texture },
    nextFrame: { value: screens[1].texture },
    mixT: { value: 0 },
    resolution: { value: new T.Vector2() },
    direction: { value: 1 },
    spacing: { value: 12 },
  };
  mixScene.add(
    new T.Mesh(
      new T.PlaneGeometry(2, 2),
      new T.ShaderMaterial({
        uniforms,
        vertexShader:
          "varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position,1.);}",
        fragmentShader: dotWipe,
      }),
    ),
  );
  function size() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.dataset.quality = ["low", "medium", "high"][budget];
    dpr = Math.min(
      devicePixelRatio * [0.7, 0.86, 1][budget],
      w / h < 0.91 ? 1.7 : 1.55,
      Math.sqrt([475000, 925000, 1820000][budget] / (w * h)),
    );
    previous = -1;
    previousTheme = null;
    stage?.budget(budget);
    film.budget(budget);
    r.setPixelRatio(dpr);
    r.setSize(w, h, false);
    uniforms.resolution.value.set(w * dpr, h * dpr);
    uniforms.spacing.value = (w / h < 0.91 ? 9 : Math.max(12, w / 91)) * dpr;
    const k = Math.min(
      1,
      Math.sqrt([310000, 438000, 625000][budget] / (w * h * dpr * dpr)),
    );
    screens.forEach((a) =>
      a.setSize(Math.round(w * dpr * k), Math.round(h * dpr * k)),
    );
  }
  const resize = new ResizeObserver(size);
  resize.observe(canvas);
  size();
  const lost = (e) => {
    e.preventDefault();
    broken = true;
    canvas.dataset.ready = "false";
    document.documentElement.classList.remove("dimensional");
  };
  const restore = () => {
    broken = false;
    first = true;
    size();
  };
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restore);
  function draw(state, dt, t, idle) {
    if (dead || broken || !w || !h) return;
    if (!initial.image && !initial.userData.error && state.page === 0) return;
    if (initial.userData.error) {
      failed();
      return;
    }
    // An idle filmstrip, gallery or skills backdrop has no time-based changes.
    // Never reuse a frame across a filter, texture, theme or viewport change.
    const still = idle && !state.transition && [1, 2, 3].includes(state.page);
    const position = state.page === 1 ? state.about : state.pos;
    if (still && !first && previous === loaded && printedPage === state.page &&
        previousTheme === state.light && printedPool === state.pool &&
        printed === position) return;
    if (!idle || state.page >= 4) quality(state, dt, t);
    if (previousTheme === null) state.homeSettled=false;
    previousTheme = state.light;
    previous = still ? loaded : -1;
    printed = position;
    printedPage = state.page;
    printedPool = state.pool;
    if (!state.transition && state.page===0 && idle && !first && state.phase===1 && state.homeSettled && !state.spin && state.lastHomeLight===state.light) return;
    state.lastHomeLight=state.light;
    state.homeSettled=state.page===0 && !state.transition && idle && state.phase===1;
    const move = state.transition;
    function drawScene(i, target, side) {
      if (i !== 0 && i !== 1 && i !== 3 && !stage) {
        stage = createStage(load);
        stage.budget(budget);
      }
      const mode = i === 0 ? home : i === 1 || i === 3 ? film : stage;
      const { scene, camera } = mode.render(i, state, dt, t, w, h, side);
      r.setRenderTarget(target);
      // Render targets store display values alongside the authored film.
      const color = scene.background.getHex();
      if (target) scene.background.convertLinearToSRGB();
      r.render(scene, camera);
      if (target) scene.background.setHex(color);
    }
    if (move) {
      const { from, to, p, dir } = move;
      if (to === 1 && (!captured || !captured.isConnected)) capture();
      uniforms.portraitSide.value = captured
        ? from === 1
          ? -1
          : to === 1
            ? 1
            : 0
        : 0;
      drawScene(from, screens[0], -dir * p);
      drawScene(to, screens[1], dir * (1 - p));
      uniforms.mixT.value = p;
      uniforms.direction.value = dir;
      r.setRenderTarget(null);
      r.render(mixScene, ortho);
    } else {
      drawScene(state.page, null, 0);
      captured = null;
    }
    const hasPrint =
      (state.page !== 1 && state.page !== 3) ||
      !!load(
        work[state.page === 1 ? Math.round(state.about * 8) : state.index]
          .image,
      ).image;
    if (canvas.dataset.print !== String(hasPrint))
      canvas.dataset.print = String(hasPrint);
    if (first) {
      first = false;
      document.documentElement.classList.add("dimensional");
      canvas.dataset.ready = "true";
      const warm = () => {
        if (dead || broken) return;
        r.compile(mixScene, ortho);
        r.compile(film.scene, film.camera);
        // Warm only the first pose, without competing with the hero portrait.
        if (navigator.connection?.saveData || state.page !== 0) return;
        const image = new Image();
        const next = "/shiyab/turn01.webp";
        image.fetchPriority = "low";
        image.src = window.previewAssets?.[next] || next;
      };
      if (window.requestIdleCallback)
        window.requestIdleCallback(warm, { timeout: 460 });
      else setTimeout(warm, 190);
    }
  }
  function dispose() {
    dead = true;
    resize.disconnect();
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", restore);
    for (const obj of [home.scene, film.scene, stage?.scene, mixScene].filter(Boolean))
      obj.traverse((x) => {
        x.geometry?.dispose();
        if (x.isInstancedMesh) x.dispose();
        if (x.material)
          [].concat(x.material).forEach((m) => {
            m.map?.dispose();
            m.dispose();
          });
      });
    print.dispose();
    home.dispose();
    film.dispose();
    stage?.dispose();
    screens.forEach((x) => x.dispose());
    maps.forEach((tex) => tex.dispose());
    r.dispose();
    document.documentElement.classList.remove("dimensional");
  }
  return { draw, dispose, capture };
}

// State shared by the WebGL surfaces, the portrait player, and accessible controls.
import { chapters, work } from "./data";
export const limit = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const wrap = (v) => ((v % work.length) + work.length) % work.length;
export const z = {
  page: 0,
  pool: work.map((_, j) => j),
  award: 0,
  reflow: 0,
  about: 0,
  goal: 0,
  pos: 0,
  target: 0,
  index: 0,
  layer: 0,
  job: 4,
  x: 0,
  y: 0,
  mx: 0,
  my: 0,
  opening: 0,
  speed: 0,
  drag: false,
  transition: null,
};
const sCurve = (x) => x * x * (3 - 2 * x);
export function controls({
  paint,
  select,
  activate,
  job,
  honor,
  open,
  canvas,
  reduced,
}) {
  let lock = 0,
    action = null,
    last = performance.now(),
    active = true,
    request = 0,
    engine = null;
  let age = 0,
    velocity = 0,
    wheelTime = 0,
    bookend = 0,
    lastPaint = 0;
  const block = () =>
    !!document.querySelector('dialog[open],.orb[aria-expanded="true"]');
  const staticView = location.search.includes("flat") || reduced;
  const fail = () => {
    engine?.dispose();
    engine = null;
    document.documentElement.dataset.static = "true";
  };
  document.documentElement.dataset.motion = reduced ? "off" : "on";
  if (!staticView) {
    delete document.documentElement.dataset.static;
    import("./World")
      .then(({ start }) => {
        if (active) engine = start(canvas, fail);
      })
      .catch((e) => {
        console.error(e);
        fail();
      });
  } else fail();
  const loop = (v) => ((v % z.pool.length) + z.pool.length) % z.pool.length;
  function update() {
    const i = z.pool[loop(Math.round(z.pos))];
    if (i !== z.index) {
      z.index = i;
      select(i);
    }
    paint(z);
  }
  function go(next, instant = false) {
    if (typeof next === "string")
      next = chapters.findIndex(([id]) => id === next);
    if (next < 0 || next >= chapters.length || (next === z.page && !instant))
      return;
    const prev = z.page;
    if (prev === 1) engine?.capture();
    z.page = next;
    action = null;
    z.drag = false;
    velocity = 0;
    wheelTime = 0;
    z.opening = 0;
    if (next === 1) {
      z.goal = z.about = prev === 2 ? 1 : prev === 0 ? 0 : z.about;
    }
    if (next === 3) {
      z.target = z.pos = Math.round(z.pos);
    }
    if (!instant && engine && !reduced) {
      z.transition = { from: prev, to: next, dir: next > prev ? 1 : -1, p: 0 };
      age = 0;
    } else z.transition = null;
    lock = performance.now() + (instant ? 0 : 625);
    bookend = 0;
    activate(next);
    document.querySelector(".exhibit")?.focus({ preventScroll: true });
    if (!instant) history.replaceState(null, "", "#" + chapters[next][0]);
    update();
  }
  function seek(i) {
    if (z.page === 1) {
      z.goal = limit(i / 8);
      if (reduced) z.about = z.goal;
    } else {
      const near = Math.round(z.pos);
      const half = Math.floor(z.pool.length / 2);
      z.target = near + loop(z.pool.indexOf(i) - near + half) - half;
      if (reduced) z.pos = z.target;
    }
    wheelTime = 0;
    velocity = 0;
    update();
  }
  function nudge(dir) {
    if (z.page === 1) seek(limit(Math.round(z.goal * 8) + dir, 0, 8));
    else if (z.page === 3) seek(z.pool[loop(Math.round(z.target) + dir)]);
    else if (z.page === 4) {
      z.job = limit(z.job + dir, 0, 4);
      job(z.job);
    } else if (z.page === 5) {
      z.award = limit(z.award + dir, 0, 3);
      honor(z.award);
    } else go(z.page + dir);
  }
  function scroll(d, x = 0) {
    const now = performance.now(),
      side = Math.abs(x) > Math.abs(d),
      delta = side ? x : d;
    const dir = Math.sign(delta);
    if (!dir || z.transition || z.opening || now < lock || action) return;
    if (z.page === 1) {
      const atEdge = (dir < 0 && z.goal <= 0) || (dir > 0 && z.goal >= 1);
      if (!side && atEdge && now > bookend) {
        go(z.page + dir);
        return;
      }
      z.goal = limit(z.goal + delta / Math.max(1200, innerHeight * 2.65));
      if (!atEdge || now <= bookend) bookend = now + 215;
      if (reduced) z.about = z.goal;
    } else if (z.page === 3) {
      // Vertical scrolling exits at either end. Horizontal gestures always wrap.
      if (
        !side &&
        ((dir === 1 && z.index === z.pool.at(-1)) ||
          (dir === -1 && z.index === z.pool[0])) &&
        now > bookend
      ) {
        go(z.page + dir);
        return;
      }
      const lap = Math.floor(Math.round(z.pos) / z.pool.length);
      z.target += limit(delta / 180, -1.28, 1.28);
      if (!side)
        z.target = limit(
          z.target,
          lap * z.pool.length,
          (lap + 1) * z.pool.length - 1,
        );
      wheelTime = now;
      bookend = now + 545;
      if (reduced) z.pos = z.target;
    } else if (Math.abs(delta) > 4) go(z.page + dir);
  }
  function wheel(e) {
    let pane = e.target.closest("[data-scroll]");
    if (pane && pane.scrollHeight <= pane.clientHeight + 1)
      pane = pane.parentElement?.closest("[data-scroll]");
    if (
      pane &&
      pane.scrollHeight > pane.clientHeight + 1 &&
      ((e.deltaY > 0 &&
        pane.scrollTop + pane.clientHeight < pane.scrollHeight - 1) ||
        (e.deltaY < 0 && pane.scrollTop > 1))
    )
      return;
    if (z.list || block() || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    const k = e.deltaMode === 1 ? 19 : e.deltaMode === 2 ? innerHeight : 1;
    scroll(
      e.shiftKey ? 0 : e.deltaY * k,
      (e.shiftKey ? e.deltaY : e.deltaX) * k,
    );
  }
  function down(e) {
    if (z.list || e.button !== 0 || block() || z.transition || !e.isPrimary)
      return;
    const onTitle =
      e.pointerType === "touch" &&
      e.target.closest(".bill button,.projectInfo button");
    if (!onTitle && e.target.closest("button,a,input,select,dialog,summary"))
      return;
    const content = e.target.closest("[data-scroll]");
    if (
      content &&
      (content.scrollHeight > content.clientHeight + 1 ||
        content.closest(".stageText") ||
        content.closest(".fullStory"))
    )
      return;
    const film = e.target.closest("[data-film]");
    if (film) {
      wheelTime = 0;
      velocity = 0;
      z.target = z.pos;
      z.goal = z.about;
    }
    if (!film && e.pointerType === "mouse" && z.page !== 0 && z.page !== 6)
      return;
    let now = performance.now();
    action = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      prevX: e.clientX,
      last: now,
      shot: z.page === 1 ? z.about : z.pos,
      film: !!film,
      axis: null,
    };
    if (film || e.pointerType === "touch")
      e.target.setPointerCapture?.(e.pointerId);
  }
  function move(e) {
    if (!block() && e.pointerType === "mouse") {
      if (e.target.closest?.("nav,header,button")) {
        z.mx = z.my = 0;
        return;
      }
      z.mx = e.clientX / innerWidth - 0.5;
      z.my = 0.5 - e.clientY / innerHeight;
    }
    if (!action || action.id !== e.pointerId) return;
    const a = action,
      dx = a.x - e.clientX,
      dy = a.y - e.clientY,
      now = performance.now();
    if (!a.axis && Math.hypot(dx, dy) > 5) {
      a.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (e.pointerType === "touch")
        document.querySelector(".exhibit")?.setPointerCapture?.(e.pointerId);
    }
    if (a.axis === "x" && a.film) {
      z.drag = true;
      const small = innerWidth / innerHeight < 0.91;
      const size =
        innerWidth *
        (z.page === 1 ? (small ? 0.235 : 0.112) : small ? 0.745 : 0.324);
      if (z.page === 1) {
        velocity = limit(
          (((a.prevX - e.clientX) / size) * 1000) / Math.max(9, now - a.last),
          -7,
          7,
        );
        z.goal = z.about = limit(a.shot + dx / (size * 8));
      } else {
        const v =
          (((a.prevX - e.clientX) / size) * 1000) / Math.max(9, now - a.last);
        velocity = limit(velocity * 0.53 + v * 0.47, -8, 8);
        z.target = z.pos = a.shot + dx / size;
      }
      a.prevX = e.clientX;
      a.last = now;
      update();
    } else if (a.axis === "y" && z.page === 1) {
      const d = dy / (innerHeight * 1.47);
      z.goal = z.about = limit(a.shot + d);
      update();
    }
  }
  function up(e) {
    const a = action;
    if (!a || e.pointerId !== a.id) return;
    action = null;
    z.drag = false;
    if (e.type === "pointercancel") {
      velocity = 0;
      z.target = Math.round(z.pos);
      return;
    }
    const dx = a.x - e.clientX,
      dy = a.y - e.clientY;
    if (a.axis === "x" && a.film) {
      if (z.page === 3) {
        if (performance.now() - a.last > 95) velocity = 0;
        z.target = Math.round(z.pos + velocity * 0.145);
        if (reduced) z.pos = z.target;
      } else z.goal = z.about;
      velocity = 0;
    } else if (a.axis === "y" && Math.abs(dy) > 43) {
      const dir = Math.sign(dy);
      if (
        z.page !== 1 ||
        (a.shot === 0 && dir < 0) ||
        (a.shot === 1 && dir > 0)
      )
        go(z.page + dir);
    } else if (!a.axis && a.film) {
      const x = e.clientX / innerWidth - 0.5,
        phone = innerWidth / innerHeight < 0.91;
      if (z.page === 1 && staticView)
        seek(limit(Math.floor((e.clientX / innerWidth) * 9), 0, 8));
      else if (z.page === 1)
        seek(
          wrap(
            Math.round(
              z.about * 8 +
                Math.asin(limit((2 * x) / 1.64, -1, 1)) /
                  (0.63 * (phone ? 0.458 : 0.217)),
            ),
          ),
        );
      else if (Math.abs(x) < (phone ? 0.383 : 0.162)) open(z.index);
      else nudge(Math.sign(x));
    } else if (a.axis === "x" && z.page === 4 && Math.abs(dx) > 36)
      nudge(Math.sign(dx));
    if (e.pointerType !== "mouse") {
      z.mx = 0;
      z.my = 0;
    }
  }
  function key(e) {
    if (
      z.list ||
      block() ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.target.closest("input,textarea,select")
    )
      return;
    let pane = e.target.closest("[data-scroll]");
    if (pane && pane.scrollHeight <= pane.clientHeight + 1)
      pane = pane.parentElement?.closest("[data-scroll]");
    if (
      pane &&
      pane.scrollHeight > pane.clientHeight + 1 &&
      ["ArrowUp", "ArrowDown", "PageDown", "PageUp"].includes(e.key)
    )
      return;
    const dir = ["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key) ? -1 : 1;
    if (
      e.target.closest(".scrubber") &&
      [
        "Home",
        "End",
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
      ].includes(e.key)
    ) {
      z.goal =
        e.key === "Home"
          ? 0
          : e.key === "End"
            ? 1
            : limit((Math.round(z.goal * 60) + dir) / 60);
      if (reduced) z.about = z.goal;
    } else if (["ArrowLeft", "ArrowRight"].includes(e.key)) nudge(dir);
    else if (["ArrowUp", "ArrowDown", "PageUp", "PageDown"].includes(e.key))
      go(z.page + dir);
    else if (e.key === "Home" || e.key === "End") go(e.key === "Home" ? 0 : 6);
    else return;
    e.preventDefault();
  }
  function frame(now) {
    request = requestAnimationFrame(frame);
    if (document.hidden || block() || (z.list && !z.transition)) {
      last = now;
      return;
    }
    const elapsed = Math.max(0.001, (now - last) * 0.001),
      dt = limit(elapsed, 0.001, 0.09);
    last = now;
    const old = z.page === 1 ? z.about * 8 : z.pos;
    if (!z.drag) {
      z.about += (z.goal - z.about) * (1 - Math.exp(-dt * 19));
      if (Math.abs(z.about - z.goal) < 0.00035) z.about = z.goal;
      if (wheelTime && now - wheelTime > 110) {
        z.target = Math.round(z.target);
        wheelTime = 0;
        if (reduced) z.pos = z.target;
      }
      z.pos += (z.target - z.pos) * (1 - Math.exp(-dt * 10));
      if (Math.abs(z.target - z.pos) < 0.0006) z.pos = z.target;
    }
    const value = z.page === 1 ? z.about * 8 : z.pos;
    z.speed +=
      ((z.drag ? velocity : (value - old) / dt) - z.speed) *
      (1 - Math.exp(-dt * 12));
    z.speed = limit(z.speed, -12, 12);
    z.x += (z.mx - z.x) * (1 - Math.exp(-dt * 6));
    z.y += (z.my - z.y) * (1 - Math.exp(-dt * 6));
    z.reflow = Math.max(0, z.reflow - elapsed * 2.4);
    const shifting = !!z.transition;
    if (z.transition) {
      age += Math.min(0.15, elapsed);
      const p = limit(age / (innerWidth / innerHeight < 0.91 ? 0.59 : 0.84));
      z.transition.p = sCurve(p);
      if (p >= 1) z.transition = null;
    }
    update();
    if (!engine) return;
    const idle =
      !z.drag &&
      !shifting &&
      !z.reflow &&
      z.about === z.goal &&
      z.pos === z.target &&
      !z.opening &&
      Math.abs(z.speed) < 0.01 &&
      Math.abs(z.x - z.mx) + Math.abs(z.y - z.my) < 0.001;
    const interval =
      idle && !(z.phase < 1) ? (z.page === 1 || z.page === 3 ? 150 : 39) : 0;
    if (now - lastPaint < interval) return;
    lastPaint = now;
    try {
      engine.draw(z, dt, now * 0.001, idle);
    } catch (e) {
      console.error(e);
      fail();
    }
  }
  function leave() {
    action = null;
    z.drag = false;
    velocity = 0;
    z.mx = 0;
    z.my = 0;
  }
  function disengage() {
    if (!action) z.mx = z.my = 0;
  }
  document.documentElement.addEventListener("pointerleave", disengage);
  const events = [
    ["wheel", wheel],
    ["pointerdown", down],
    ["pointerup", up],
    ["pointercancel", up],
    ["pointermove", move],
    ["keydown", key],
    ["blur", leave],
  ];
  events.forEach(([k, f]) => window.addEventListener(k, f, { passive: false }));
  request = requestAnimationFrame(frame);
  return {
    go,
    nudge,
    seek,
    dispose() {
      document.documentElement.removeEventListener("pointerleave", disengage);
      active = false;
      cancelAnimationFrame(request);
      engine?.dispose();
      events.forEach(([k, f]) => window.removeEventListener(k, f));
      z.transition = null;
      action = null;
      z.drag = false;
    },
  };
}

import React, { useEffect, useRef } from "react";
import { z } from "../experience/control";
import portrait from "../assets/photos/shiyab-color.webp";

const layers = import.meta.glob("../assets/platter/*.webp", {
  eager: true,
  import: "default",
});
const source = (i) => layers["../assets/platter/" + i + ".webp"];

// Still renders of the actual meshes. A small pointer movement needs only
// the adjacent angle. Decode more of the sequence as the visitor drags.
export default function StudioFallback({ reduced }) {
  const stage = useRef();
  useEffect(() => {
    const node = stage.current;
    const plate = node.querySelector(".stillPlate");
    if (reduced) {
      plate.src = source(10);
      node.style.removeProperty("--look");
      return;
    }
    let current = 10, last = 0, wanted = 10, live = true;
    const frames = new Map();
    function display(i) {
      if (!live || wanted !== i || current === i) return;
      plate.src = source(i);
      current = i;
    }
    function requestFrame(i) {
      if (i === 10 || i < 0 || i > 20) return;
      if (frames.has(i)) return frames.get(i);
      const image = new Image();
      image.decoding = "async";
      image.src = source(i);
      frames.set(i, image);
      image.decode().then(() => display(i)).catch(() => {});
      return image;
    }
    function draw() {
      if (document.documentElement.classList.contains("dimensional")) return;
      const shift = z.x * 0.105 + z.spin;
      const next = 10 + Math.max(-10, Math.min(10, Math.round(shift / 0.056)));
      if (next !== wanted) {
        const dir = Math.sign(next - wanted);
        wanted = next;
        const nextImage = requestFrame(next);
        if (next === 10 || (nextImage.complete && nextImage.naturalWidth)) display(next);
        if (z.drag) {
          requestFrame(next + dir);
          requestFrame(next - dir);
        }
        for (const id of frames.keys()) {
          if (Math.abs(id - next) > 3) frames.delete(id);
        }
      }
      if (Math.abs(z.x - last) > 0.001 || (!z.x && last)) {
        node.style.setProperty("--look", z.x.toFixed(3));
        last = z.x;
      }
    }
    z.drawFallback = draw;
    return () => {
      live = false;
      frames.clear();
      if (z.drawFallback === draw) z.drawFallback = null;
    };
  }, [reduced]);

  return <div className="stillLife" ref={stage} aria-hidden="true">
    <div className="floorFade"><div /></div>
    <img className="stillPortrait" src={portrait} fetchPriority="high" alt="" />
    <div className="reflection" />
    <img className="stillPlate" src={source(10)} alt="" />
  </div>;
}

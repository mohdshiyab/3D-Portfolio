import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Copy,
  Search,
  LayoutGrid,
  Box,
} from "lucide-react";
import { CERTIFICATIONS_DATA as records } from "../data/credentials";
import { fmt } from "../experience/data";
import "./archive.css";

const marks = {
  Microsoft: ["MS", "#188deb"],
  IBM: ["IBM", "#155bea"],
  "Indian Institute of Technology, Bombay": ["IIT B", "#bc963f", "#192c57"],
  LinkedIn: ["in", "#1179c5"],
  Udemy: ["U", "#8a42e8"],
  CoinDCX: ["DCX", "#00a8e2", "#13357e"],
  Etrain: ["Et", "#00aa9a"],
  Skillsoft: ["Sk", "#2da462"],
  "Great Learning": ["GL", "#f0b644", "#2546a3"],
};
const distinct = (k) => [...new Set(records.map((r) => r[k]))];
const years = distinct("year"),
  issuers = distinct("issuer").sort();
const colors = (r) => {
  const [_, h, ink] = marks[r.issuer];
  return { "--brand": h, "--ink": ink || h };
};
function Insignia({ item }) {
  const logo = marks[item.issuer][0];
  return (
    <span className={"emblem " + logo.replace(" ", "")}>
      {logo === "MS" ? <i /> : logo}
    </span>
  );
}
function Engraving({ item }) {
  const sides = Number(item.slug) % 6;
  return (
    <svg viewBox="-110 -110 220 220" className="guilloche" aria-hidden="true">
      {Array.from({ length: 30 }, (_, i) => (
        <ellipse
          key={i}
          cx={sides * 4}
          cy={0}
          rx={84 - sides * 2}
          ry={24 + sides * 5}
          transform={"rotate(" + i * (6 + sides * 1.2) + ")"}
        />
      ))}
    </svg>
  );
}
function Codes({ item }) {
  const [state, change] = useState("");
  const id = item.credentialId;
  async function copy() {
    try {
      await navigator.clipboard.writeText(id);
      change("Copied");
    } catch {
      const r = document.createRange();
      r.selectNodeContents(document.getElementById("key" + item.slug));
      getSelection().removeAllRanges();
      getSelection().addRange(r);
      change(document.execCommand("copy") ? "Copied" : "Select & copy");
    }
  }
  return (
    <div className="keys">
      {id && (
        <>
          <button onClick={copy} aria-label="Copy credential ID">
            <Copy size={13} /> {state || "Copy credential ID"}
          </button>
          <code id={"key" + item.slug}>{id}</code>
        </>
      )}
      {item.skills?.join(" · ")}
      {item.url && (
        <a href={item.url} target="_blank" rel="noreferrer">
          Verify on Credly <ArrowUpRight size={15} />
        </a>
      )}
    </div>
  );
}
function Cover({ item }) {
  return (
    <div className="folio" style={colors(item)}>
      <div className="plateFront">
        <div className="foilTitle">
          <Insignia item={item} />
          <span>{item.issuer}</span>
          <b>{item.slug}</b>
        </div>
        <Engraving item={item} />
        <div className="foilCopy">
          <strong>{item.title}</strong>
          <span>
            {item.date}　 /　 {item.category}
          </span>
        </div>
      </div>
      {["left", "right", "top", "bottom", "back"].map((k) => (
        <i key={k} className={"edge " + k} />
      ))}
    </div>
  );
}
const mod = (n, len) => ((n % len) + len) % len;
function Cabinet({ items, active, set, inspect }) {
  const field = useRef(),
    drag = useRef(null),
    suppress = useRef(false);
  const n = items.length;
  const move = (d) => set(mod(active + d, n));
  function pointerDown(e) {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, t: e.timeStamp };
    suppress.current = false;
  }
  function pointerMove(e) {
    const g = drag.current;
    if (!g) return;
    const dx = e.clientX - g.x;
    if (!suppress.current && Math.abs(dx) < 6) return;
    suppress.current = true;
    field.current.setPointerCapture(e.pointerId);
    field.current.dataset.dragging = "yes";
    field.current.style.setProperty(
      "--dx",
      Math.max(-1, Math.min(1, dx / (field.current.clientWidth * 0.4))) + "",
    );
  }
  function end(e) {
    const g = drag.current;
    if (!g) return;
    drag.current = null;
    field.current.dataset.dragging = "no";
    field.current.style.setProperty("--dx", 0);
    if (
      e.type === "pointerup" &&
      suppress.current &&
      Math.abs(e.clientX - g.x) > 25
    )
      move(e.clientX < g.x ? 1 : -1);
  }
  return (
    <div className="cabinet" style={colors(items[active])}>
      <div
        ref={field}
        className="arc"
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={end}
        onPointerCancel={end}
      >
        {items.map((item, i) => {
          const d = mod(i - active + Math.floor(n / 2), n) - Math.floor(n / 2);
          if (Math.abs(d) > 3) return null;
          return (
            <button
              key={item.slug}
              className="plate"
              tabIndex={d === 0 ? 0 : -1}
              aria-label={"Inspect " + item.title}
              aria-current={d === 0}
              style={{ "--d": d, "--a": Math.abs(d), zIndex: 5 - Math.abs(d) }}
              onClick={(e) => {
                if (e.detail && suppress.current) return;
                set(i);
                inspect(item);
              }}
            >
              <Cover item={item} />
            </button>
          );
        })}
      </div>
      <div className="shelfNav">
        <button
          className="round"
          aria-label="Previous plate"
          onClick={() => move(-1)}
        >
          <ArrowLeft />
        </button>
        <button className="openRecord" onClick={() => inspect(items[active])}>
          {fmt(active + 1)} / {fmt(n)}　 View credential ↗
        </button>
        <button
          className="round"
          aria-label="Next plate"
          onClick={() => move(1)}
        >
          <ArrowRight />
        </button>
      </div>
      <small>Drag or use the arrow keys · Editorial covers</small>
    </div>
  );
}
export default function Archive({ slug, back }) {
  const [q, type] = useState(""),
    [filters, filter] = useState({ issuer: "", category: "", year: "" }),
    [order, sort] = useState("Newest"),
    [mode, view] = useState("Grid"),
    [idx, set] = useState(0);
  const focus = useRef(),
    scroll = useRef(0),
    returnTo = useRef(),
    list = useRef();
  const items = records.filter(
    (r) =>
      Object.entries(filters).every(([k, v]) => !v || r[k] === v) &&
      [
        r.title,
        r.issuer,
        r.category,
        r.date,
        r.credentialId,
        r.skills?.join(" "),
        marks[r.issuer][0],
      ]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  if (order === "Oldest") items.reverse();
  if (order === "Issuer" || order === "Title") {
    const k = order.toLowerCase();
    items.sort((a, b) => a[k].localeCompare(b[k]));
  }
  const detail = records.find((r) => r.slug === slug);
  const n = items.length;
  const active = detail ? items.indexOf(detail) : Math.min(n - 1, idx);
  const move = (d) => {
    if (!n) return;
    const j = mod(active + d, n);
    set(j);
    if (detail) {
      history.replaceState(
        history.state,
        "",
        "#certifications/" + items[j].slug,
      );
      window.dispatchEvent(new Event("hashchange"));
    }
  };
  function inspect(item) {
    scroll.current = list.current.scrollTop;
    returnTo.current = document.activeElement;
    set(items.indexOf(item));
    history.pushState({ credential: true }, "", "#certifications/" + item.slug);
    window.dispatchEvent(new Event("hashchange"));
  }
  useLayoutEffect(() => {
    if (detail) {
      focus.current?.focus({ preventScroll: true });
      focus.current?.scrollTo(0, 0);
    } else if (returnTo.current) {
      list.current.scrollTop = scroll.current;
      (mode === "Grid"
        ? document.getElementById("cred" + items[active]?.slug)
        : list.current.querySelector(".openRecord")
      )?.focus({ preventScroll: true });
      returnTo.current = null;
    }
  }, [slug]);
  useEffect(() => {
    const key = (e) => {
      if (
        e.target.closest("input,select") ||
        !n ||
        (!detail && mode === "Grid")
      )
        return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        move(e.key === "ArrowRight" ? 1 : -1);
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  });
  return (
    <section className="archiveShell">
      <div className="vault" ref={list} hidden={!!detail}>
        <div className="archiveHead">
          <div>
            <div className="kicker">
              Professional archive　 /　 {years.at(-1)}–{years[0]}
            </div>
            <h2>
              Licenses <em>&amp;</em> Certifications
            </h2>
          </div>
          <div className="archiveStats">
            {records.length} credentials　/　{issuers.length} issuers
          </div>
        </div>
        <div className="tools">
          <label>
            <Search size={16} />
            <input
              placeholder="Search credentials"
              aria-label="Search credentials"
              type="search"
              value={q}
              onChange={(e) => {
                type(e.target.value);
                set(0);
              }}
            />
          </label>
          {Object.keys(filters).map((k) => (
            <select
              aria-label={"Filter by " + k}
              key={k}
              value={filters[k]}
              onChange={(e) => {
                filter({ ...filters, [k]: e.target.value });
                set(0);
              }}
            >
              <option value="">{k[0].toUpperCase() + k.slice(1)}</option>
              {distinct(k).map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          ))}
          <select
            aria-label="Sort by"
            value={order}
            onChange={(e) => {
              sort(e.target.value);
              set(0);
            }}
          >
            {["Newest", "Oldest", "Issuer", "Title"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
        <div className="archiveTabs">
          <span role="status">
            {n} of {records.length} credentials
          </span>
          {["Grid", "3D archive"].map((m, i) => (
            <button key={m} aria-pressed={mode === m} onClick={() => view(m)}>
              {i ? <Box size={16} /> : <LayoutGrid size={16} />}
              {m}
            </button>
          ))}
        </div>
        {!n ? (
          <button
            className="under"
            onClick={() => {
              type("");
              filter({ year: "", issuer: "", category: "" });
            }}
          >
            No matching credentials. Clear filters ↗
          </button>
        ) : mode !== "Grid" ? (
          <Cabinet {...{ items, active, set, inspect }} />
        ) : (
          <div className="catalog">
            {items.map((item) => (
              <article className="entry" key={item.slug} style={colors(item)}>
                <button id={"cred" + item.slug} onClick={() => inspect(item)}>
                  <span className="entryTop">
                    <Insignia item={item} />
                    {item.issuer}
                    <ArrowUpRight size={19} />
                  </span>
                  <strong>{item.title}</strong>
                  <small>
                    {item.date}　 /　 {item.category}
                  </small>
                </button>
                <Codes item={item} />
              </article>
            ))}
          </div>
        )}
      </div>
      {detail && (
        <section
          ref={focus}
          className="record"
          tabIndex={-1}
          style={colors(detail)}
          key={detail.slug}
        >
          <button className="under" onClick={back}>
            ← All credentials
          </button>
          <div className="recordGrid">
            <div>
              <Cover item={detail} />
              <small>Editorial cover</small>
            </div>
            <div>
              <div className="kicker">
                {detail.category}　 /　 {detail.date}
              </div>
              <h2>{detail.title}</h2>
              <p>{detail.issuer}</p>
              <Codes item={detail} />
              <div className="shelfNav">
                <button
                  className="round"
                  aria-label="Previous credential"
                  onClick={() => move(-1)}
                >
                  <ArrowLeft />
                </button>
                {fmt(active + 1)} / {fmt(n)}
                <button
                  className="round"
                  aria-label="Next credential"
                  onClick={() => move(1)}
                >
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </section>
  );
}

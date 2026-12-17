import React, { useEffect, useLayoutEffect, useState, useRef } from "react";
import { ArrowUpRight, ArrowDownRight, X, Command, Search } from "lucide-react";
import {
  PERSONAL_INFO as me,
  HACKATHONS_DATA,
  modes,
  CERTIFICATIONS_DATA,
} from "../data/portfolioData";
import { chapters, fmt, jump, photos, work } from "../experience/data";
import { Brand } from "./Hero";
import { copyEmail } from "./Chapters";
export function Menu({
  close,
  show,
  toggle,
  reduced,
  archive,
  theme,
  changeMode,
}) {
  const [hover, set] = useState(0);
  return (
    <div className="menu">
      <figure>
        <img
          key={hover}
          alt=""
          src={
            [...photos, HACKATHONS_DATA.flagshipEvent.photos[0].img, photos[0]][
              hover
            ]
          }
        />
      </figure>
      <div>
        <div className="chapter">Portfolio index</div>
        {chapters.map(([id, label], i) => (
          <button
            key={id}
            onMouseEnter={() => set(i)}
            onFocus={() => set(i)}
            onClick={() => {
              close();
              requestAnimationFrame(() => jump(id));
            }}
          >
            <small>{fmt(i + 1)}</small>
            {label}
            <ArrowDownRight />
          </button>
        ))}
        <aside>
          <button onClick={() => show("profile")}>Recruiter view</button>
          <button onClick={archive}>
            Certifications ({CERTIFICATIONS_DATA.length})
          </button>
          <button onClick={changeMode}>
            {theme === "dark" ? "Light" : "Dark"} theme
          </button>
          <button onClick={toggle}>Motion {reduced ? "off" : "on"}</button>
          <button onClick={() => show("search")}>Search</button>
        </aside>
      </div>
    </div>
  );
}
export function Palette({
  show,
  open,
  close,
  toggle,
  reduced,
  changeMode,
  archive,
  choose,
  apply,
  setAward,
}) {
  const [q, type] = useState(""),
    [chosen, set] = useState(0),
    [msg, notice] = useState("");
  const go = (id) => {
    close();
    requestAnimationFrame(() => jump(id));
  };
  const commands = [
    ...chapters.map(([id, name]) => ["Go to " + name, () => go(id)]),
    [
      "Certifications (" + CERTIFICATIONS_DATA.length + ") · Credentials",
      archive,
    ],
    [
      "Education",
      () => {
        choose(1);
        go("experience");
      },
    ],
    [
      "Awards · Achievements",
      () => {
        setAward(0);
        go("hackathons");
      },
    ],
    ["View Award Documents", () => show("inspect0")],
    ["Event gallery", () => show("inspect1")],
    ["All skills", () => go("skills")],
    ["ETL demonstration", () => show("pipeline")],
    [
      "All projects",
      () => {
        apply("All");
        go("projects");
      },
    ],
    ["Call phone " + me.phone, () => (location.href = modes.tel)],
    ["WhatsApp", () => window.open(modes.wa, "_blank", "noopener")],
    ["Email " + me.email, () => (location.href = "mailto:" + me.email)],
    ["Get in touch · " + me.location, () => show("message")],
    [me.status + " · " + me.availability.join(" · "), () => go("contact")],
    [me.preferences.join(" · "), () => go("contact")],
    ["Toggle theme", changeMode],
    ["Recruiter overview", () => show("profile")],
    [
      "Open AI assistant",
      () => {
        close();
        window.__openChat?.();
      },
    ],
    [
      "Download resume",
      () => {
        close();
        const link = document.createElement("a");
        link.href = me.resumeUrl;
        link.download = "Mohammad_Shiyabuddeen_Resume.pdf";
        link.click();
      },
    ],
    [
      "Copy email",
      async () => notice((await copyEmail()) ? "Email copied" : me.email),
    ],
    ["Turn motion " + (reduced ? "on" : "off"), toggle],
    ...Object.keys(me.socials).map((x) => [
      "Open " + (x === "twitter" ? "X (Twitter)" : x),
      () => window.open(me.socials[x], "_blank", "noopener"),
    ]),
    ...work.map((p, i) => [p.title, () => open(i)]),
  ].filter(([label]) => label.toLowerCase().includes(q.toLowerCase()));
  return (
    <div
      className="palette"
      onKeyDown={(e) => {
        if (!commands.length) return;
        if (e.key === "Enter" && e.target.tagName === "INPUT") {
          e.preventDefault();
          commands[chosen][1]();
        }
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          const n =
            (chosen + (e.key === "ArrowDown" ? 1 : -1) + commands.length) %
            commands.length;
          set(n);
          document
            .querySelectorAll(".results button")
            [n]?.scrollIntoView({ block: "nearest" });
        }
      }}
    >
      <label>
        <Search size={20} />
        <input
          aria-label="Search commands"
          placeholder="Find a project or action"
          value={q}
          onChange={(e) => {
            type(e.target.value);
            set(0);
          }}
        />
      </label>
      <div role="status">{msg || (!commands.length ? "No matches" : "")}</div>
      <div className="results">
        {commands.map(([label, fn], i) => (
          <button key={label} onClick={fn} data-selected={chosen === i}>
            {label}
            <ArrowUpRight size={16} />
          </button>
        ))}
      </div>
    </div>
  );
}
export function Dialog({ name, close, children }) {
  const ref = useRef();
  useLayoutEffect(() => {
    const el = ref.current,
      old = document.activeElement;
    el.showModal();
    document.body.classList.add("locked");
    if (name === "search") el.querySelector("input")?.focus();
    else el.querySelector(".close")?.focus({ preventScroll: true });
    el.scrollTop = 0;
    return () => {
      el.close();
      document.body.classList.remove("locked");
      if (old?.isConnected) old.focus({ preventScroll: true });
    };
  }, [name]);
  return (
    <dialog
      className={"modal " + name}
      aria-label={name === "study" ? "Project case study" : name}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="modalInner">
        <button
          aria-label="Close dialog"
          className="round close"
          onClick={close}
        >
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}

import {
  Introduction,
  Biography,
  Career,
  Awards,
  Contact,
} from "./components/Stories";
import React, { useState, useRef, useLayoutEffect } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Download,
  Menu as Bars,
  Command,
  UserRound,
  Moon,
  Sun,
} from "lucide-react";
import gsap from "gsap";
import { chapters, fmt, work, journey, jump, photos } from "./experience/data";
import { z, controls } from "./experience/control";
import {
  PERSONAL_INFO as me,
  HACKATHONS_DATA as honors,
} from "./data/portfolioData";
import { Brand } from "./components/Hero";
import { Study } from "./components/Projects";
import { Inspect, Recruiter, Form } from "./components/Chapters";
import { Menu, Palette, Dialog } from "./components/Navigation";
import Pipeline from "./components/common/DataEngineeringWidget";
import ChatBot from "./components/ChatBot";
import ShiyabTurn from "./ShiyabTurn";
import Skills from "./components/Skills";
const Archive = React.lazy(() => import("./components/Archive"));
const short = [
  "Health System",
  "LiveConnect",
  "NextGen-Hire",
  "Crowdfunding",
  "Trading Bot",
  "College-Compass",
  "Real Estate",
  "Service-Hub",
  "Inventory",
];
function Header({ show, theme, changeMode }) {
  return (
    <header className="mast">
      <button
        className="nameplate"
        aria-label="Home"
        onClick={() => jump("home")}
      >
        <Brand />
        <span>Shiyab</span>
      </button>
      <nav>
        <button onClick={() => jump("about")}>About</button>
        <button onClick={() => jump("projects")}>Work</button>
        <a href={me.socials.github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={13} />
        </a>
        <button
          className="mastAction"
          aria-label="Command palette"
          title="Command palette (Ctrl/⌘ K)"
          onClick={() => show("search")}
        >
          <Command size={17} />
          <span>K</span>
        </button>
        <a
          className="mastAction"
          aria-label="Download resume"
          download
          href={me.resumeUrl}
        >
          <Download size={16} />
          <span>Résumé</span>
        </a>
        <button
          className="mastAction theme"
          aria-label={
            "Switch to " + (theme === "dark" ? "light" : "dark") + " theme"
          }
          onClick={changeMode}
        >
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <button
          className="mastAction recruit"
          aria-label="Recruiter view"
          onClick={() => show("profile")}
        >
          <UserRound size={17} />
          <span>Recruiter view</span>
        </button>
        <button
          className="burger"
          aria-label="Menu"
          onClick={() => show("menu")}
        >
          <Bars size={19} />
        </button>
      </nav>
    </header>
  );
}
function Timeline({ page, go }) {
  return (
    <nav aria-label="Chapter timeline" className="chapters">
      <i className="needle" style={{ "--page": page }} />
      {chapters.map(([id, title], i) => (
        <button
          key={id}
          onClick={() => go(i)}
          aria-label={title}
          aria-current={page === i ? "step" : undefined}
        >
          <small>{fmt(i + 1)}</small>
          <span>{title}</span>
        </button>
      ))}
    </nav>
  );
}
function Playbill({ i, open }) {
  return (
    <div className="bill">
      <div className="eyeline">
        <span>Featured project</span>
        <span>{fmt(i + 1)} / 09</span>
      </div>
      <div className="billFocus" key={i}>
        <h2>
          <button onClick={() => open(i)}>
            {short[i]} <ArrowUpRight />
          </button>
        </h2>
        <p>{work[i].subtitle}</p>
        <div className="metatype">{work[i].tags.slice(0, 3).join(" / ")}</div>
      </div>
    </div>
  );
}
function About({ i, open }) {
  return (
    <div className="spread">
      <div className="photograph">
        <ShiyabTurn />
      </div>
      <div className="biography">
        <Biography i={i} />
        <Playbill i={i} open={open} />
      </div>
      <div
        className="scrubber"
        role="slider"
        tabIndex="0"
        data-film="about"
        aria-label="Portrait and projects"
        aria-valuenow={Math.round(z.about * 60) + 1}
        aria-valuemin="1"
        aria-valuemax="61"
        aria-valuetext={short[i] + " · Frame " + (Math.round(z.about * 60) + 1)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            open(i);
          }
        }}
      >
        <div className="stripFlat">
          {work.map((p, j) => (
            <img
              key={p.id}
              src={p.image}
              alt=""
              className={j === i ? "chosen" : ""}
              draggable="false"
            />
          ))}
        </div>
      </div>
      <div className="dragNote">
        Drag to turn <span>↔</span>
      </div>
    </div>
  );
}
function Gallery({ i, open, seek, nudge, filter, apply }) {
  const p = work[i];
  const [list, switchTo] = useState(false);
  useLayoutEffect(() => {
    z.list = list;
    return () => {
      z.list = false;
    };
  }, [list]);
  return (
    <div className="reel" data-list={list}>
      <div
        className="strip"
        role="button"
        tabIndex="0"
        data-film="work"
        aria-label={"Open " + p.title}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open(i);
          }
        }}
      >
        <img className="flatCover" src={p.image} alt={p.title} />
      </div>
      <div className="filterLine">
        <div className="viewSwitch">
          <button aria-pressed={!list} onClick={() => switchTo(false)}>
            3D Gallery
          </button>
          <span>
            {fmt(z.pool.indexOf(i) + 1)} / {fmt(z.pool.length)}
          </span>
          <button aria-pressed={list} onClick={() => switchTo(true)}>
            Project Index
          </button>
        </div>
        <div className="filters">
          {["All", "Full Stack", "AI & Tools", "Web3 & Cloud"].map((f) => (
            <button
              key={f}
              aria-pressed={f === filter}
              onClick={() => apply(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      {list && (
        <section
          data-scroll=""
          className="projectIndex"
          tabIndex="0"
          aria-label="Project index"
        >
          {z.pool.map((j) => (
            <button key={work[j].id} onClick={() => open(j)}>
              <small>{fmt(j + 1)}</small>
              <img src={work[j].image} alt="" />
              <div>
                <strong>{work[j].title}</strong>
                <span>{work[j].subtitle}</span>
              </div>
              <em>{work[j].category}</em>
              <ArrowUpRight size={18} />
            </button>
          ))}
        </section>
      )}
      <div className="reelList" aria-label="Select a project">
        {work.map(
          (entry, j) =>
            z.pool.includes(j) && (
              <button
                key={entry.id}
                aria-label={"Select " + entry.title}
                onClick={() => seek(j)}
                aria-pressed={i === j}
              >
                {fmt(j + 1)}
                <span>{short[j]}</span>
              </button>
            ),
        )}
      </div>
      <div className="projectInfo" aria-live="polite">
        <div key={p.id} className="billFocus">
          <div className="metatype">{p.category}</div>
          <h1>
            <button onClick={() => open(i)}>
              {p.title} <ArrowUpRight size={24} />
            </button>
          </h1>
          <p>{p.subtitle}</p>
        </div>
      </div>
      <div className="galleryKeys" data-one={z.pool.length === 1}>
        <button aria-label="Previous project" onClick={() => nudge(-1)}>
          <ArrowLeft />
        </button>
        <button aria-label="Next project" onClick={() => nudge(1)}>
          <ArrowRight />
        </button>
        <button className="under" onClick={() => open(i)}>
          View project <ArrowUpRight size={14} />
        </button>
      </div>
    </div>
  );
}
function OnStage({
  page,
  job,
  setJob,
  show,
  award,
  setAward,
  archive,
  reduced,
}) {
  const role = journey[job];
  const dates = ["2020", "2022", "Jan ’26", "Jul ’26", "Oct ’26"];
  const labels = [
    "SHIYAB",
    "",
    "ENGINEERING",
    "",
    "EXPERIENCE",
    "AWARDS",
    "CONTACT",
  ];
  return (
    <>
      <div className="staticStage">
        {page === 0 || page === 6 ? (
          <img
            src={window.previewAssets?.["/shiyab/01.webp"] || "/shiyab/01.webp"}
            alt="Shiyab"
          />
        ) : (
          <img
            alt=""
            src={
              page === 4
                ? role.photo
                : page === 5
                  ? honors.flagshipEvent.photos[0].img
                  : work[0].image
            }
          />
        )}
        <b>{labels[page]}</b>
      </div>
      {page === 0 && <Introduction {...{ show, reduced }} />}
      {page === 4 && <Career {...{ job, setJob, show }} />}
      {page === 5 && <Awards {...{ award, setAward, show, archive }} />}
      {page === 6 && <Contact show={show} />}
    </>
  );
}
function getTheme() {
  try {
    return localStorage.getItem("shiyabTheme") === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}
export default function App() {
  const [award, honor] = useState(0),
    [filter, setFilter] = useState("All"),
    [theme, themeSet] = useState(getTheme),
    [slug, focusRecord] = useState("");
  const changeMode = () => themeSet((t) => (t === "dark" ? "light" : "dark"));
  function setAward(k) {
    z.award = k;
    honor(k);
  }
  function apply(f, project) {
    z.pool = work
      .map((_, j) => j)
      .filter(
        (j) =>
          f === "All" ||
          work[j].category === f ||
          (j === 0 && f === "AI & Tools"),
      );
    z.pos = z.target = project ?? 0;
    z.index = z.pool[z.pos];
    z.speed = 0;
    select(z.index);
    setFilter(f);
    z.reflow = reduced ? 0 : 1;
  }
  const [page, activate] = useState(0),
    [i, select] = useState(0),
    [a, about] = useState(0),
    [job, setJob] = useState(4);
  const caseOrder = useRef(work.map((_, i) => i));
  const [modal, show] = useState(null),
    [index, setIndex] = useState(0),
    [reduced, reduce] = useState(
      matchMedia("(prefers-reduced-motion:reduce)").matches,
    );
  const pad = useRef(),
    ui = useRef(),
    control = useRef(null),
    route = useRef(false),
    first = useRef(true);
  useLayoutEffect(() => {
    z.light = theme === "light";
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.scene = page;
    document.documentElement.dataset.edition = page === 5 ? award : job;
    try {
      localStorage.setItem("shiyabTheme", theme);
    } catch {}
  }, [theme, page, award, job]);
  const archive = () => {
    if (!location.hash.startsWith("#certifications"))
      history.pushState({ archive: true }, "", "#certifications");
    focusRecord("");
    show("archive");
  };
  const go = (id) => {
      gsap.killTweensOf(z, "opening");
      z.opening = 0;
      control.current?.go(id);
    },
    seek = (n) => control.current?.seek(n),
    nudge = (d) => control.current?.nudge(d);
  const toggle = () => reduce((x) => !x);
  const open = (k, replace = false) => {
    if (!replace)
      caseOrder.current =
        z.page === 3 && !document.querySelector("dialog[open]")
          ? z.pool
          : work.map((_, i) => i);
    const launch = () => {
      if (z.page === 3 && z.pool.includes(k) && caseOrder.current === z.pool) {
        z.target = z.pos = z.pool.indexOf(k);
        z.index = k;
        select(k);
      }

      setIndex(k);
      show("study");
      history[replace ? "replaceState" : "pushState"](
        { study: true },
        "",
        "#project/" + work[k].id,
      );
      route.current = true;
      requestAnimationFrame(() =>
        document.querySelector(".modal")?.scrollTo(0, 0),
      );
    };
    if (
      !replace &&
      z.page === 3 &&
      !z.list &&
      !document.querySelector("dialog[open]") &&
      !reduced
    ) {
      z.target = Math.round(z.pos);
      gsap.killTweensOf(z, "opening");
      gsap.to(z, {
        opening: 1,
        duration: 0.48,
        ease: "power2.inOut",
        onComplete: () => {
          if (z.page === 3) launch();
          else z.opening = 0;
        },
      });
    } else launch();
  };
  function close() {
    if (location.hash.startsWith("#certifications")) {
      if (history.state?.credential || history.state?.archive) {
        history.back();
        return;
      }
      if (slug) {
        history.replaceState(null, "", "#certifications");
        focusRecord("");
        return;
      }
      history.replaceState(null, "", "#hackathons");
    }

    if (location.hash.startsWith("#project/")) {
      if (route.current && history.state?.study) {
        history.back();
        return;
      }
      history.replaceState(null, "", "#projects");
    }
    show(null);
    gsap.to(z, {
      opening: 0,
      duration: reduced ? 0 : 0.43,
      ease: "power2.out",
    });
  }
  useLayoutEffect(() => {
    let last = -1,
      frame = -1;
    const driver = controls({
      canvas: pad.current,
      reduced,
      activate,
      select,
      open,
      job: setJob,
      honor,
      paint(state) {
        const v = state.transition?.p ?? 1;
        const layer = ui.current;
        if (layer.classList.contains("printing") !== !!state.transition)
          layer.classList.toggle("printing", !!state.transition);
        const target =
          state.page === 1 ? Math.round(state.about * 8) : state.index;
        if (state.page === 1) {
          const f = Math.round(state.about * 60);
          state.frame?.(state.about);
          if (f !== frame) {
            const slider = layer.querySelector(".scrubber");
            slider?.setAttribute("aria-valuenow", f + 1);
            slider?.setAttribute(
              "aria-valuetext",
              short[target] + " · Frame " + (f + 1),
            );
            frame = f;
          }
          if (target !== last) {
            about(target);
            last = target;
          }
        }
        if ((state.page === 1 || state.page === 3) && !reduced) {
          const q = state.page === 1 ? state.about * 8 : state.pos;
          const blur =
            Math.max(0, Math.abs(q - Math.round(q)) - 0.24) *
            26 *
            Math.min(1, Math.abs(state.speed) / 1.8);
          if (layer.style.getPropertyValue("--mist") !== blur.toFixed(1) + "px")
            layer.style.setProperty("--mist", blur.toFixed(1) + "px");
        }
        const opacity =
          Math.min(1, Math.max(0, (v - 0.23) * 1.75)) * (1 - state.opening);
        if (layer.style.opacity !== String(opacity))
          layer.style.opacity = String(opacity);
      },
    });
    control.current = driver;
    function navigate(e) {
      gsap.killTweensOf(z, "opening");
      driver.go(e.detail.id, e.detail.instant);
    }
    function hash() {
      const id = location.hash.slice(1),
        k = work.findIndex((p) => id === "project/" + p.id);
      if (id === "certifications" || id.startsWith("certifications/")) {
        if (
          (first.current ||
            (!history.state?.archive && !history.state?.credential)) &&
          z.page !== 5
        )
          driver.go("hackathons", true);
        focusRecord(id.split("/")[1] || "");
        show("archive");
        return;
      }
      if (k >= 0) {
        if (!route.current) {
          apply("All", k);
          driver.go("projects", true);
        }
        setIndex(k);
        show("study");
      } else {
        const restore = route.current;
        route.current = false;
        show(null);
        gsap.killTweensOf(z, "opening");
        gsap.to(z, { opening: 0, duration: reduced ? 0 : 0.45 });
        if (!restore && chapters[z.page][0] !== (id || "home"))
          driver.go(id === "awards" ? "hackathons" : id || "home", true);
      }
    }
    if (first.current) {
      hash();
      first.current = false;
    }
    const commands = (e) => {
      if (
        e.key === "Escape" &&
        z.opening &&
        !document.querySelector("dialog[open]")
      ) {
        gsap.killTweensOf(z, "opening");
        gsap.to(z, { opening: 0, duration: 0.2 });
      }
      if (
        document.querySelector("dialog[open]") ||
        e.target.closest("input,textarea")
      )
        return;
      if (
        ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") ||
        e.key === "/"
      ) {
        e.preventDefault();
        show("search");
      }
    };
    const media = matchMedia("(prefers-reduced-motion:reduce)"),
      onChange = (e) => reduce(e.matches);
    media.addEventListener("change", onChange);
    window.addEventListener("chapter", navigate);
    window.addEventListener("hashchange", hash);
    window.addEventListener("keydown", commands);
    return () => {
      driver.dispose();
      media.removeEventListener("change", onChange);
      window.removeEventListener("chapter", navigate);
      window.removeEventListener("hashchange", hash);
      window.removeEventListener("keydown", commands);
    };
  }, [reduced]);
  function choose(k) {
    z.job = k;
    setJob(k);
  }
  const props = {
    close,
    show,
    open,
    toggle,
    reduced,
    archive,
    changeMode,
    choose,
    theme,
    setAward,
    apply,
  };
  return (
    <>
      <canvas className="world" ref={pad} aria-hidden="true" />
      <Header {...props} />
      <main
        tabIndex={-1}
        className="exhibit"
        aria-label={chapters[page][1]}
        ref={ui}
      >
        {page === 1 ? (
          <About i={a} open={open} />
        ) : page === 2 ? (
          <Skills onOpenPipeline={() => show("pipeline")} reduced={reduced} />
        ) : page === 3 ? (
          <Gallery
            filter={filter}
            apply={apply}
            i={i}
            open={open}
            seek={seek}
            nudge={nudge}
          />
        ) : (
          <OnStage
            key={page}
            {...{
              page,
              job,
              setJob: choose,
              award,
              setAward,
              archive,
              reduced,
              show,
            }}
          />
        )}
      </main>
      {page === 1 && z.transition?.from === 0 && !reduced && (
        <aside aria-hidden="true" className="passage">
          <img src={photos[2]} alt="" />
          <div>
            <em>Design. Develop. Test.</em>From first sketch to working
            software.
          </div>
        </aside>
      )}
      <Timeline page={page} go={go} />
      <ChatBot />
      {modal && (
        <Dialog name={modal} close={close}>
          {modal === "profile" ? (
            <Recruiter {...props} />
          ) : modal === "menu" ? (
            <Menu {...props} />
          ) : modal === "search" ? (
            <Palette {...props} />
          ) : modal === "study" ? (
            <Study index={index} open={open} order={caseOrder.current} />
          ) : modal === "pipeline" ? (
            <Pipeline />
          ) : modal === "message" ? (
            <Form />
          ) : modal === "archive" ? (
            <React.Suspense fallback={<p>Loading archive…</p>}>
              <Archive slug={slug} back={close} />
            </React.Suspense>
          ) : (
            <Inspect index={Number(modal.at(-1))} />
          )}
        </Dialog>
      )}
    </>
  );
}

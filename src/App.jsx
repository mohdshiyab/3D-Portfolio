import React, { useState, useRef, useLayoutEffect } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ArrowDown,
  Download,
  Menu as Bars,
} from "lucide-react";
import gsap from "gsap";
import { chapters, fmt, work, journey, jump } from "./experience/data";
import { z, controls } from "./experience/control";
import {
  PERSONAL_INFO as me,
  HACKATHONS_DATA as honors,
} from "./data/portfolioData";
import { Brand } from "./components/Hero";
import { Study } from "./components/Projects";
import {
  Inspect,
  Recruiter,
  Form,
  Honors,
  Socials,
} from "./components/Chapters";
import { Menu, Palette, Dialog } from "./components/Navigation";
import Pipeline from "./components/common/DataEngineeringWidget";
import ChatBot from "./components/ChatBot";
import ShiyabTurn from "./ShiyabTurn";
import Skills from "./components/Skills";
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
function Header({ show }) {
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
        <button className="recruit" onClick={() => show("profile")}>
          Recruiter view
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
        <div className="bioTop">
          <h1>Mohammad Shiyabuddeen</h1>
          <p>
            I build web apps for real-time conversations and work on data
            pipelines at Stellapps in Bengaluru.
          </p>
          <div className="disciplines">
            <div>
              <small>Tools</small>React, Node.js, PostgreSQL
            </div>
            <div>
              <small>Exploring</small>Voice AI, WebRTC, ETL
            </div>
          </div>
        </div>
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
function Gallery({ i, open, seek, nudge }) {
  const p = work[i];
  return (
    <div className="reel">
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
      <div className="reelLabel">
        Selected work <span> / {fmt(i + 1)} of 09</span>
      </div>
      <div className="reelList" aria-label="Project index">
        {work.map((entry, j) => (
          <button
            key={entry.id}
            aria-label={"Select " + entry.title}
            onClick={() => seek(j)}
            aria-pressed={i === j}
          >
            {fmt(j + 1)}
            <span>{short[j]}</span>
          </button>
        ))}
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
      <div className="galleryKeys">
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
function OnStage({ page, job, setJob, show }) {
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
          <img src="/shiyab/01.webp" alt="Shiyab" />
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
      {page === 0 && (
        <div className="intro copy">
          <h1>
            Full-stack developer <br />
            &amp; data engineer.
          </h1>
          <p>
            I’m Mohammad Shiyabuddeen. I build real-time web apps and data
            pipelines in Bengaluru, India.
          </p>
          <div className="act">
            <a className="resume" href={me.resumeUrl} download>
              Résumé <Download size={15} />
            </a>
            <button className="under" onClick={() => show("message")}>
              Contact <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      )}
      {page === 0 && (
        <button className="startHint" onClick={() => jump("about")}>
          <ArrowDown size={15} /> Scroll to explore
        </button>
      )}
      {page === 4 && (
        <>
          <div className="copy career">
            <div className="eyeline">{role.when}</div>
            <h1 key={job}>{role.name}</h1>
            <p>{role.role}</p>
            <button className="under" onClick={() => show("profile")}>
              Full experience <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="asideNote">
            <div className="steps">
              {dates.map((d, i) => (
                <button
                  key={i}
                  aria-pressed={job === i}
                  onClick={() => setJob(i)}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
      {page === 5 && (
        <>
          <div className="copy awardsCopy">
            <div className="eyeline">
              {honors.flagshipEvent.name} · {honors.flagshipEvent.date}
            </div>
            <h1>Two first prizes.</h1>
            <p>
              {honors.flagshipEvent.team} · {honors.flagshipEvent.scale} ·{" "}
              {honors.flagshipEvent.organizer}.
            </p>
            <div className="awardTracks">
              {honors.flagshipEvent.wins.map((w) => (
                <div className="awardTrack" key={w.theme}>
                  <small>
                    {w.badge} · {w.sponsor}
                  </small>
                  <span>{w.theme}</span>
                </div>
              ))}
            </div>
            <button className="under" onClick={() => show("honors")}>
              All recognition &amp; certificates <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="awardTargets">
            <button
              aria-label="Inspect the certificate"
              onClick={() => show("inspect0")}
            />
            <button
              aria-label="Inspect the prizes"
              onClick={() => show("inspect1")}
            />
          </div>
          <div className="asideNote awardsAside">
            <div className="eyeline">Other honors &amp; certs</div>
            <div className="honorBrief">
              {honors.otherHonors.map((h) => (
                <button
                  type="button"
                  key={h.event}
                  onClick={() => show("honors")}
                >
                  <strong>{h.title}</strong>
                  <small>
                    {h.event} · {h.org}
                  </small>
                </button>
              ))}
            </div>
            <div className="choices">
              {["Certificate", "Prizes"].map((a, i) => (
                <button key={i} onClick={() => show("inspect" + i)}>
                  {a} ↗
                </button>
              ))}
            </div>
          </div>
        </>
      )}
      {page === 6 && (
        <div className="copy hello">
          <h1>Let’s work together.</h1>
          <a href={"mailto:" + me.email}>{me.email}</a>
          <div className="act">
            <button className="resume" onClick={() => show("message")}>
              Message <ArrowUpRight size={16} />
            </button>
            <a className="under" href={me.resumeUrl} download>
              Résumé <Download size={14} />
            </a>
          </div>
          <Socials />
        </div>
      )}
    </>
  );
}
export default function App() {
  const [page, activate] = useState(0),
    [i, select] = useState(0),
    [a, about] = useState(0),
    [job, setJob] = useState(4);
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
  const go = (id) => {
      gsap.killTweensOf(z, "opening");
      z.opening = 0;
      control.current?.go(id);
    },
    seek = (n) => control.current?.seek(n),
    nudge = (d) => control.current?.nudge(d);
  const toggle = () => reduce((x) => !x);
  const open = (k, replace = false) => {
    const launch = () => {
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
      if (k >= 0) {
        if (!route.current) {
          z.pos = z.target = k;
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
        if (!restore) driver.go(id || "home", true);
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
  const props = { close, show, open, toggle, reduced };
  return (
    <>
      <canvas className="world" ref={pad} aria-hidden="true" />
      <Header show={show} />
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
          <Gallery i={i} open={open} seek={seek} nudge={nudge} />
        ) : (
          <OnStage
            key={page}
            {...{
              page,
              job,
              setJob: choose,
              show,
            }}
          />
        )}
      </main>
      <Timeline page={page} go={go} />
      <ChatBot />
      {modal && (
        <Dialog name={modal} close={close}>
          {modal === "profile" ? (
            <Recruiter open={open} onInspect={(k) => show("inspect" + k)} />
          ) : modal === "menu" ? (
            <Menu {...props} />
          ) : modal === "search" ? (
            <Palette {...props} />
          ) : modal === "study" ? (
            <Study index={index} open={open} />
          ) : modal === "pipeline" ? (
            <Pipeline />
          ) : modal === "message" ? (
            <Form />
          ) : modal === "honors" ? (
            <article className="profile">
              <Honors onInspect={(k) => show("inspect" + k)} />
            </article>
          ) : (
            <Inspect index={Number(modal.at(-1))} />
          )}
        </Dialog>
      )}
    </>
  );
}

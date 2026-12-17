import React, { useState } from "react";
import {
  Pause,
  Play,
  ArrowUpRight,
  Workflow,
  KeyRound,
  AudioLines,
  DatabaseZap,
  Waypoints,
  Boxes,
  Video,
  PanelsTopLeft,
  Network,
  Zap,
  Bot,
  Database,
  Terminal,
} from "lucide-react";
import { SKILLS_DATA } from "../data/portfolioData";
import "./skills.css";

const iconFiles = import.meta.glob("../assets/skills/*.svg", {
  eager: true,
  import: "default",
});

const CATEGORY_NAMES = [
  "Frontend",
  "Backend",
  "AI & Voice",
  "Data",
  "DevOps & QA",
  "Design",
];

import { SKILL_GROUPS } from "../data/skillCatalog.js";
const symbols = {
  AudioLines,
  Bot,
  Boxes,
  Database,
  DatabaseZap,
  KeyRound,
  Network,
  PanelsTopLeft,
  Terminal,
  Video,
  Waypoints,
  Workflow,
  Zap,
};
function Logo({ mark }) {
  const Icon = symbols[mark] || mark;
  if (typeof Icon !== "string") {
    return <Icon strokeWidth={1.7} aria-hidden="true" />;
  }
  return (
    <img
      draggable="false"
      alt=""
      className={`mark-${Icon}`}
      src={iconFiles[`../assets/skills/${Icon}.svg`]}
    />
  );
}

export default function Skills({ onOpenPipeline, reduced = false }) {
  const [group, setGroup] = useState(0);
  const [chosen, setChosen] = useState(0);
  const [hover, setHover] = useState(null);
  const [paused, setPaused] = useState(false);

  const items = SKILL_GROUPS[group];
  const activeIndex = hover ?? chosen;
  const activeSkill = items[activeIndex] || items[0];

  return (
    <section id="skills" className="toolkit in-view" aria-label="Skills">
      <div className="skillSide">
        <div className="skillHead">
          <div>
            <div className="eyeline skillsEyebrow">Engineering</div>
            <h1 className="skillsDisplay">
              Skills<span>.</span>
            </h1>
          </div>
          {onOpenPipeline && (
            <button
              type="button"
              className="under skillsDemoMobile"
              onClick={onOpenPipeline}
            >
              Run ETL demo <ArrowUpRight size={14} />
            </button>
          )}
        </div>

        <div className="skillKeys" role="group" aria-label="Skill categories">
          {CATEGORY_NAMES.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={group === i}
              onClick={() => {
                if (group !== i) {
                  setChosen(0);
                  setHover(null);
                  setGroup(i);
                }
              }}
            >
              <small>0{i + 1}</small>
              {name}
              <span>{String(SKILL_GROUPS[i].length).padStart(2, "0")}</span>
            </button>
          ))}
        </div>

        {onOpenPipeline && (
          <button
            type="button"
            className="under skillsDemoDesktop"
            onClick={onOpenPipeline}
          >
            Run the ETL demo <ArrowUpRight size={15} />
          </button>
        )}
      </div>

      <div className={`sky${paused || reduced ? " still" : ""}`}>
        <button
          type="button"
          className="pauseRing"
          aria-label={paused ? "Play logo animation" : "Pause logo animation"}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? <Play /> : <Pause />}
        </button>

        <div
          className="orbitField"
          key={group}
          role="group"
          aria-label={SKILLS_DATA[group]?.category || CATEGORY_NAMES[group]}
        >
          <div className="ringLine" />
          <div className="ringLine inner" />

          <div className="rotor">
            {items.map((s, i) => (
              <div
                key={s.short}
                className="spoke"
                style={{
                  "--angle": `${(360 * i) / items.length}deg`,
                  "--delay": `${i * 0.048}s`,
                }}
              >
                <div className="counter">
                  <div className="arrival">
                    <button
                      type="button"
                      className="satellite"
                      aria-label={s.full}
                      aria-pressed={chosen === i}
                      data-active={i === activeIndex}
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") setHover(i);
                      }}
                      onPointerLeave={() => setHover(null)}
                      onClick={() => {
                        setChosen(i);
                        setHover(null);
                      }}
                      onFocus={(e) => {
                        if (e.target.matches(":focus-visible")) setHover(i);
                      }}
                      onBlur={() => setHover(null)}
                    >
                      <span>
                        <Logo mark={s.mark} />
                      </span>
                      <b>{s.short}</b>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="focusMark" aria-live="polite" aria-atomic="true">
            <div key={activeSkill.short}>
              <Logo mark={activeSkill.mark} />
              <h2>{activeSkill.full}</h2>
              <p>{activeSkill.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

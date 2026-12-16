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

const SKILL_GROUPS = [
  [
    { mark: "react", short: "React", description: "Component-based interfaces", full: "React.js" },
    { mark: "nextjs-icon", short: "Next.js", description: "Routing and server rendering", full: "Next.js 14" },
    { mark: "typescript-icon", short: "TypeScript", description: "Type-safe application code", full: "TypeScript" },
    { mark: "javascript", short: "JavaScript", description: "Browser and server logic", full: "JavaScript (ES6+)" },
    { mark: "tailwindcss-icon", short: "Tailwind", description: "Utility-first responsive styling", full: "Tailwind CSS" },
    { mark: "redux", short: "Redux", description: "Predictable application state", full: "Redux Toolkit" },
    { mark: "zustand", short: "Zustand", description: "Lightweight state stores", full: "Zustand" },
    { mark: "daisyui-icon", short: "DaisyUI", description: "Reusable UI components", full: "DaisyUI" },
    { mark: "html-5", short: "HTML5", description: "Semantic page structure", full: "HTML5" },
    { mark: "css-3", short: "CSS3", description: "Layout and keyframe motion", full: "CSS3" },
  ],
  [
    { mark: "nodejs-icon", short: "Node.js", description: "Server-side JavaScript runtime", full: "Node.js" },
    { mark: "express", short: "Express", description: "API routes and middleware", full: "Express.js" },
    { mark: Zap, short: "FastAPI", description: "Async Python APIs & microservices", full: "FastAPI" },
    { mark: Network, short: "REST", description: "Structured HTTP endpoints", full: "RESTful APIs" },
    { mark: "socket-io", short: "Socket.IO", description: "Live messaging and presence", full: "Socket.io (WebSockets)" },
    { mark: "webrtc", short: "WebRTC", description: "Encrypted peer-to-peer calls", full: "WebRTC (Video/Audio)" },
    { mark: "jwt-icon", short: "JWT", description: "Token-based authentication", full: "JWT Authentication" },
    { mark: KeyRound, short: "Bcrypt", description: "Secure password hashing", full: "Bcrypt" },
  ],
  [
    { mark: "google-gemini-icon", short: "Gemini", description: "Multimodal reasoning and generation", full: "Google Gemini API" },
    { mark: Bot, short: "LangGraph", description: "Stateful workflows with Groq LLM", full: "LangGraph & Groq LLM" },
    { mark: "vapi-icon", short: "Vapi", description: "Conversational voice assistants", full: "Vapi AI (Voice Synthesis)" },
    { mark: AudioLines, short: "AssemblyAI", description: "Real-time speech-to-text recognition", full: "AssemblyAI (Speech-to-Text)" },
  ],
  [
    { mark: "postgresql", short: "PostgreSQL", description: "Relational queries and reporting", full: "PostgreSQL" },
    { mark: "mongodb-icon", short: "MongoDB", description: "Flexible document storage", full: "MongoDB" },
    { mark: "mysql-icon", short: "MySQL", description: "Structured relational databases", full: "MySQL" },
    { mark: "mongoose", short: "Mongoose", description: "Schema validation for MongoDB", full: "Mongoose" },
    { mark: "drizzle-orm-icon", short: "Drizzle", description: "Type-safe SQL queries", full: "Drizzle ORM" },
    { mark: Database, short: "SQLAlchemy", description: "Python relational data modeling", full: "SQLAlchemy" },
    { mark: Workflow, short: "ETL", description: "High-volume ingestion via \\copy", full: "ETL Pipelines (\\copy)" },
  ],
  [
    { mark: "docker-icon", short: "Docker", description: "Containerized pipelines and apps", full: "Docker" },
    { mark: Waypoints, short: "Apache Hop", description: "Visual data workflows & migrations", full: "Apache Hop 2.19.0" },
    { mark: DatabaseZap, short: "Pentaho", description: "Data transformation jobs (PDI)", full: "Pentaho (PDI)" },
    { mark: "linux-tux", short: "Linux", description: "Shell scripting & cron scheduling", full: "Linux / Shell & Cron" },
    { mark: Terminal, short: "Automation", description: "Selenium, Robot Framework & Excel QA", full: "Python / Selenium / Robot" },
    { mark: "aws", short: "AWS", description: "Cloud compute and object storage", full: "AWS (EC2, S3)" },
    { mark: "vercel-icon", short: "Vercel", description: "Web & serverless deployments", full: "Vercel" },
    { mark: "git", short: "Git", description: "Distributed version control", full: "Git" },
    { mark: "github-icon", short: "GitHub", description: "Repository workflows and collaboration", full: "GitHub" },
    { mark: "postman-icon", short: "Postman", description: "API contract and endpoint testing", full: "Postman" },
  ],
  [
    { mark: "figma", short: "Figma", description: "Interface design", full: "Figma (UI/UX)" },
    { mark: "adobe-premiere", short: "Premiere", description: "Video editing & post-production", full: "Adobe Premiere Pro" },
    { mark: Boxes, short: "Systems", description: "Reusable design tokens and patterns", full: "Design Systems" },
    { mark: PanelsTopLeft, short: "Prototypes", description: "Interactive user journeys", full: "Prototyping" },
    { mark: Video, short: "Video", description: "Camera work and visual storytelling", full: "Videography" },
  ],
];

function Logo({ mark: Icon }) {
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

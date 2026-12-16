import React, { useState } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { work, fmt } from "../experience/data";
import { FEATURED_PROJECT as flagship } from "../data/portfolioData";
const wrap = (n) => ((n % work.length) + work.length) % work.length;

function Architecture() {
  const [step, set] = useState(0);
  const phases = [
    [
      "Interface",
      "Patients enter symptoms by voice or text in the React interface. They can also book a doctor’s appointment.",
    ],
    [
      "Authentication",
      "Clerk signs users in. Patients, doctors and administrators have different permissions for appointments and verification.",
    ],
    [
      "API & data",
      "Node.js and Express handle requests. MongoDB stores application records.",
    ],
    [
      "Voice & AI",
      "AssemblyAI transcribes speech, Gemini generates a text response and Vapi supports the voice interaction.",
    ],
    [
      "Video & follow-up",
      "WebRTC connects patients and doctors for video calls. The app also supports downloadable PDF summaries and medicine reminders.",
    ],
  ];
  return (
    <div className="architecture">
      <h3>Inside the application</h3>
      <div className="layers">
        {phases.map(([k], i) => (
          <button key={k} onClick={() => set(i)} aria-pressed={i === step}>
            <small>{fmt(i + 1)}</small>
            {k}
          </button>
        ))}
      </div>
      <p aria-live="polite">{phases[step][1]}</p>
      <h3>Features</h3>
      <ul>
        {flagship.keyFeatures.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <p>{flagship.recognition}</p>
    </div>
  );
}
export function Study({ index, open }) {
  const p = work[index];
  return (
    <article className="caseStudy" key={index}>
      <div className="chapter">
        {fmt(index + 1)} / {p.category}
      </div>
      <h2>{p.title}</h2>
      <p className="studyDeck">{p.subtitle}</p>
      <img
        className="caseImage"
        src={p.image}
        alt={p.title + " project artwork"}
      />
      <div className="caseBody">
        <div className="caseLinks">
          {p.liveDemo && (
            <a
              href={p.liveDemo}
              target="_blank"
              rel="noreferrer"
              className="primary"
            >
              Live demo <ArrowUpRight size={16} />
            </a>
          )}
          <a
            href={p.github}
            className="textLink"
            target="_blank"
            rel="noreferrer"
          >
            Source code <ArrowUpRight size={15} />
          </a>
        </div>
        <p>{p.description}</p>
        <p className="tech">{p.tags.join("  ·  ")}</p>
      </div>
      {index === 0 && <Architecture />}
      <div className="studyBottom">
        <button
          className="nextCase"
          onClick={() => open(wrap(index + 1), true)}
        >
          Next project <ArrowRight />
        </button>
      </div>
    </article>
  );
}

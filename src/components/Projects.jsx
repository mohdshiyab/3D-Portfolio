import React, { useState } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { work, fmt } from "../experience/data";
import { FEATURED_PROJECT as flagship } from "../data/portfolioData";

function Architecture() {
  const [step, set] = useState(0);
  const phases = flagship.architecture.map((x) => [x.title, x.desc]);
  return (
    <div className="architecture">
      <h3>Voice and clinical workflow</h3>
      <div className="archNote">
        <span>Voice interaction · steps 1–4</span>
        <span>Separate appointment</span>
      </div>
      <div className="layers">
        {phases.map(([k], i) => (
          <button key={k} onClick={() => set(i)} aria-pressed={i === step}>
            <small>{fmt(i + 1)}</small>
            {k}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        <strong>
          {step === 4 ? "Separate video consultation" : "Voice and text"}
        </strong>{" "}
        · {phases[step][1]}
      </p>
      <p>
        Clerk handles sign-in. Node.js and Express manage appointments and role
        permissions, with records stored in MongoDB. Patients can also book a
        WebRTC consultation with a doctor.
      </p>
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
export function Study({ index, open, order }) {
  const p = work[index];
  return (
    <article className="caseStudy" key={index}>
      <div className="chapter">
        {fmt(index + 1)} / {p.badge || p.category}
      </div>
      <h2>{p.title}</h2>
      <p className="studyDeck">{p.tagline || p.subtitle}</p>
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
      {order.length > 1 && (
        <div className="studyBottom">
          <button
            className="nextCase"
            onClick={() =>
              open(order[(order.indexOf(index) + 1) % order.length], true)
            }
          >
            Next project <ArrowRight />
          </button>
        </div>
      )}
    </article>
  );
}

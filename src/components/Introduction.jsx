import React, { useLayoutEffect, useRef, useState } from "react";
import { Download, Github, Linkedin, Orbit, Rotate3D } from "lucide-react";
import { PERSONAL_INFO as me } from "../data/portfolioData";
import { jump } from "../experience/data";
import { z } from "../experience/control";
import { startPrisms } from "../experience/prisms";
import StudioFallback from "./StudioFallback";
import colorPortrait from "../assets/photos/shiyab-color.webp";
import spectrum from "../assets/photos/spectrum.webp";

const fields = [
  {
    name: "Full-stack",
    story:
      "I built LiveConnect for real-time chat and NextGen-Hire for live video interviews.",
    tint: "#ff713b",
  },
  {
    name: "Data engineering",
    story:
      "At Stellapps, I use PostgreSQL, Pentaho and Apache Hop to move and check data.",
    tint: "#64d9ff",
  },
  {
    name: "QA",
    story:
      "I test web apps and APIs at Stellapps, reproduce bugs and check fixes.",
    tint: "#67edc1",
  },
  {
    name: "DevOps",
    story:
      "I’m learning DevOps through Linux, Docker and scheduled jobs for data pipelines.",
    tint: "#c6a5ff",
  },
];

// Draw the greeting in a continuous pen stroke above the name.
function Greeting() {
  return (
    <svg
      className="handHello"
      viewBox="0 0 216 68"
      fill="none"
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="skewX(-10)"
      >
        <path
          pathLength="1"
          d="M19 46 Q25 27 31 11 M13 34 C31 30 38 28 56 28 M61 8 Q50 30 48 44 C48 53 57 41 62 38 C81 26 71 22 65 29 C53 46 72 48 84 29 C77 48 89 44 101 26 C98 43 86 69 76 62 Q68 55 107 38 M114 39 Q112 45 109 48"
        />
        <path
          pathLength="1"
          d="M130 16 Q148 12 163 13 M148 15 L139 42 M125 44 L154 41 M174 9 L170 18 M164 30 L160 43 C174 21 183 22 176 41 C191 20 195 26 192 36 Q189 48 215 33"
        />
      </g>
    </svg>
  );
}

function Art({ reduced, field }) {
  const ref = useRef(null);
  useLayoutEffect(() => startPrisms(ref.current, z, reduced), [reduced]);
  return (
    <div
      ref={ref}
      className="spectrumArt"
      data-focus={field}
      aria-hidden="true"
      title={reduced ? undefined : "Drag to turn the glass"}
    >
      <div className="lightField" />
      <img
        src={spectrum}
        className="glassBack"
        alt=""
        draggable="false"
        fetchPriority="high"
      />
      <img
        src={colorPortrait}
        className="litPortrait"
        alt=""
        draggable="false"
        fetchPriority="high"
      />
      <img src={spectrum} className="glassFront" alt="" draggable="false" />
      <canvas className="cutGlass" />
    </div>
  );
}

function Actions() {
  return (
    <div className="heroLinks">
      <button className="seeWork" onClick={() => jump("projects")}>
        View work
      </button>
      <a href={me.resumeUrl} download className="getResume">
        <Download size={17} strokeWidth={2.2} /> Résumé
      </a>
      <div className="heroSocial">
        <a
          href={me.socials.github}
          aria-label="GitHub"
          target="_blank"
          rel="noreferrer"
        >
          <Github />
        </a>
        <a
          href={me.socials.linkedin}
          aria-label="LinkedIn"
          target="_blank"
          rel="noreferrer"
        >
          <Linkedin />
        </a>
      </div>
    </div>
  );
}

export default function Introduction({ reduced }) {
  const [field, select] = useState(0);
  const [studio, switchView] = useState(false);
  const focus = fields[field];
  useLayoutEffect(() => {
    z.studio = studio;
    z.homeSettled = false;
    z.spin = 0;
    document.documentElement.dataset.intro = studio ? "studio" : "spectrum";
    return () => {
      z.studio = false;
      delete document.documentElement.dataset.intro;
    };
  }, [studio]);

  function changeField(e, i) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const n = fields.length;
    const next =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? n - 1
          : (i + (e.key === "ArrowRight" ? 1 : n - 1)) % n;
    select(next);
    e.currentTarget.parentElement.children[next].focus();
  }

  return (
    <>
      {studio ? (
        <>
          <StudioFallback reduced={reduced} />
          <div
            className="turnSurface"
            title="Drag the stage to rotate"
            aria-hidden="true"
          />
          <section className="studioRole">
            <div className="studioName">
              <span className="ruleRed" aria-hidden="true" />
              {me.name}
            </div>
            <h1>
              Software
              <br /> engineer
            </h1>
            <div className="studioActions">
              <button onClick={() => jump("projects")}>View work</button>
              <a href={me.resumeUrl} download>
                Résumé <Download />
              </a>
            </div>
          </section>
        </>
      ) : (
        <div className="spectrumHome" style={{ "--focus-color": focus.tint }}>
          <Art reduced={reduced} field={field} />
          <section className="spectrumBio" aria-label="Introduction">
            <Greeting />
            <h1 aria-label={"Hey, I’m Shiyab. " + me.name}>
              Shiyab<span>.</span>
            </h1>
            <div className="fieldTabs" role="tablist" aria-label="What I do">
              {fields.map(({ name }, i) => (
                <button
                  role="tab"
                  key={name}
                  id={"field-" + i}
                  aria-selected={i === field}
                  aria-controls="field-story"
                  tabIndex={i === field ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => changeField(e, i)}
                >
                  {name}
                </button>
              ))}
            </div>
            <div
              role="tabpanel"
              id="field-story"
              aria-labelledby={"field-" + field}
              aria-live="polite"
            >
              <p key={field}>{focus.story}</p>
            </div>
            <Actions />
          </section>
        </div>
      )}
      <button
        className="sceneSwitch"
        onClick={() => switchView((v) => !v)}
        aria-pressed={studio}
        aria-label={studio ? "Return to color portrait" : "Open 3D studio"}
      >
        {studio ? <Orbit /> : <Rotate3D />}
        {studio ? "Portrait" : "3D studio"}
      </button>
    </>
  );
}

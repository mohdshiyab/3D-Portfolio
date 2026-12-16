import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  PERSONAL_INFO as me,
  HACKATHONS_DATA as honors,
  EXPERIENCE_DATA as jobs,
  EDUCATION_DATA as schools,
  CERTIFICATIONS_DATA as certificates,
  SKILLS_DATA,
} from "../data/portfolioData";
import { work } from "../experience/data";

import { isFirebaseConfigured } from "../lib/firebase";
import { saveContactMessage } from "../services/contactService";

export function Inspect({ index }) {
  const photos = honors.flagshipEvent.photos;
  const [current, setCurrent] = useState(index || 0);
  const [zoom, toggle] = useState(false);

  useEffect(() => {
    setCurrent(index || 0);
    toggle(false);
  }, [index]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") {
        setCurrent((p) => (p + 1) % photos.length);
        toggle(false);
      } else if (e.key === "ArrowLeft") {
        setCurrent((p) => (p - 1 + photos.length) % photos.length);
        toggle(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [photos.length]);

  const item = photos[current] || photos[0];
  return (
    <div className="inspect">
      <div className="inspectTop">
        <span className="chapter inspectBadge">
          Verified Proof · Document {current + 1} of {photos.length}
        </span>
        <div className="inspectActions">
          <button
            type="button"
            className="round"
            aria-label="Previous document"
            onClick={() => {
              setCurrent((p) => (p - 1 + photos.length) % photos.length);
              toggle(false);
            }}
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            className="round"
            aria-label="Next document"
            onClick={() => {
              setCurrent((p) => (p + 1) % photos.length);
              toggle(false);
            }}
          >
            <ChevronRight />
          </button>
          <button
            type="button"
            aria-label={zoom ? "Zoom out" : "Zoom in"}
            onClick={() => toggle(!zoom)}
            className="round"
          >
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
        </div>
      </div>
      <div className="inspectFrame">
        <img
          className={zoom ? "zoom" : ""}
          src={item.img}
          alt={item.caption}
          onClick={() => toggle(!zoom)}
        />
      </div>
      <div className="inspectMeta">
        <h3>{item.caption}</h3>
        <p>{item.detail}</p>
        <p className="inspectSub">
          {honors.flagshipEvent.name} · {honors.flagshipEvent.track} ·{" "}
          {honors.flagshipEvent.date} · {honors.flagshipEvent.organizer}
        </p>
        <p className="inspectSub">{honors.flagshipEvent.signatories}</p>
      </div>
    </div>
  );
}

export function Honors({ onInspect }) {
  const { flagshipEvent, otherHonors } = honors;
  return (
    <div className="honorsView">
      <div className="chapter">Honors &amp; Competitive Engineering</div>
      <h2>{honors.headline}</h2>
      <p className="honorsLead">
        {flagshipEvent.name} · {flagshipEvent.scale} · {flagshipEvent.date} ·{" "}
        {flagshipEvent.organizer}
      </p>

      <blockquote className="honorsQuote">
        “{flagshipEvent.quote}”
        <cite>— {flagshipEvent.team}</cite>
      </blockquote>

      <h3>First Prize Winning Tracks · {flagshipEvent.track}</h3>
      <div className="honorsGrid two">
        {flagshipEvent.wins.map((x) => (
          <div className="honorCard featured" key={x.theme}>
            <span className="honorTag">{x.badge}</span>
            <h4>{x.theme}</h4>
            <p>Sponsor: {x.sponsor}</p>
          </div>
        ))}
      </div>

      <div className="honorCitation">
        <span className="honorLabel">Certificate Citation</span>
        <p>{flagshipEvent.citation}</p>
        <small>{flagshipEvent.signatories}</small>
      </div>

      <h3>Verification Proof &amp; Official Documents</h3>
      <div className="honorsGrid two">
        {flagshipEvent.photos.map((item, idx) => (
          <button
            type="button"
            className="proofCard"
            key={item.caption}
            onClick={() => onInspect?.(idx)}
          >
            <img src={item.img} alt={item.caption} loading="lazy" />
            <div>
              <strong>{item.caption}</strong>
              <span>{item.detail}</span>
            </div>
          </button>
        ))}
      </div>

      <h3>Other Competitions &amp; Achievements</h3>
      <div className="honorsGrid three">
        {otherHonors.map((x) => (
          <div className="honorCard" key={x.event}>
            <span className="honorMeta">{x.event}</span>
            <h4>{x.title}</h4>
            <span className="honorOrg">{x.org}</span>
            <p>{x.desc}</p>
          </div>
        ))}
      </div>

      <h3>Technical Certifications</h3>
      <div className="honorsGrid two">
        {certificates.map((x) => (
          <div className="honorCard compact" key={x.title}>
            <span className="honorTag subtle">{x.badge}</span>
            <h4>{x.title}</h4>
            <p>
              {x.issuer} · {x.date}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
export function Socials() {
  return (
    <div className="socials">
      {Object.entries(me.socials).map(([name, link], i) => (
        <a key={name} target="_blank" rel="noreferrer" href={link}>
          {["GitHub", "LinkedIn", "Instagram", "X"][i]}
          <ArrowUpRight size={14} />
        </a>
      ))}
    </div>
  );
}
export function Recruiter({ open, onInspect }) {
  return (
    <article className="profile">
      <div className="chapter">Recruiter overview</div>
      <h2>{me.name}</h2>
      <p>
        {me.title} · {me.location}
      </p>
      <p>
        I work on real-time communication, AI-assisted web applications and data
        pipelines. My toolkit includes React, Node.js, PostgreSQL and Apache
        Hop.
      </p>
      <a className="primary" href={me.resumeUrl} download>
        Download résumé <ArrowUpRight size={15} />
      </a>
      <a href={"mailto:" + me.email}>{me.email}</a>
      <Socials />
      <h3>Experience</h3>
      {jobs.map((x) => (
        <section key={x.company}>
          <h4>{x.company}</h4>
          <small>
            {x.duration} · {x.location}
          </small>
          <p>{x.role}</p>
          <ul>
            {x.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
      ))}
      <h3>Selected work</h3>
      {work.slice(0, 3).map((x, i) => (
        <button className="textLink" key={x.id} onClick={() => open(i)}>
          {x.title} <ArrowUpRight size={14} />
        </button>
      ))}
      <h3>Education</h3>
      {schools.map((x) => (
        <p key={x.degree}>
          {x.institution} · {x.degree} · {x.duration}
        </p>
      ))}
      <h3>Skills</h3>
      {SKILLS_DATA.map((x) => (
        <p key={x.category}>
          <strong>{x.category}</strong>
          <br />
          {x.skills.join(", ")}
        </p>
      ))}
      <Honors onInspect={onInspect} />
    </article>
  );
}
export async function copyEmail() {
  try {
    await navigator.clipboard.writeText(me.email);
    return true;
  } catch {
    const t = document.createElement("textarea");
    t.value = me.email;
    (document.querySelector("dialog[open]") || document.body).append(t);
    t.select();
    const ok = document.execCommand("copy");
    t.remove();
    return ok;
  }
}
export function Form() {
  const [status, set] = useState("");
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget,
      data = Object.fromEntries(new FormData(form));
    if (!isFirebaseConfigured) {
      window.location.href =
        "mailto:" +
        me.email +
        "?subject=" +
        encodeURIComponent(data.subject || "Portfolio inquiry") +
        "&body=" +
        encodeURIComponent(
          data.message + "\n\n" + data.name + " · " + data.email,
        );
      set("Finish sending in your email app.");
      return;
    }
    set("Sending…");
    try {
      await saveContactMessage(data);
      form.reset();
      set("Message sent. Thank you!");
    } catch (err) {
      set(err.message || "Please try emailing me directly.");
    }
  }
  return (
    <form className="contactForm" onSubmit={submit}>
      <h2>Get in touch</h2>
      <a href={"mailto:" + me.email}>{me.email}</a>
      {["name", "email", "subject", "message"].map((k) => (
        <label key={k}>
          {k}
          {k === "message" ? (
            <textarea
              required
              name={k}
              minLength={5}
              rows={4}
              maxLength={2000}
            />
          ) : (
            <input
              id={"contact-" + k}
              name={k}
              type={k === "email" ? "email" : "text"}
              minLength={k === "name" ? 2 : 1}
              required={k !== "subject"}
              maxLength={100}
            />
          )}
        </label>
      ))}
      <button className="primary" disabled={status === "Sending…"}>
        {isFirebaseConfigured ? "Send message" : "Open email draft"}{" "}
        <ArrowUpRight size={16} />
      </button>
      <p role="status">{status}</p>
    </form>
  );
}

import React, { useEffect, useState, useRef } from "react";
import {
  ArrowUpRight,
  Copy,
  Check,
  ArrowUp,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  PERSONAL_INFO as me,
  HACKATHONS_DATA as honors,
  EXPERIENCE_DATA as jobs,
  EDUCATION_DATA as schools,
  CERTIFICATIONS_DATA as certificates,
  SKILLS_DATA,
} from "../data/portfolioData";
import { journey, work, fmt, jump } from "../experience/data";

import { isFirebaseConfigured } from "../lib/firebase";
import { saveContactMessage } from "../services/contactService";
export function Inspect({ index }) {
  const [zoom, toggle] = useState(false);
  const item = honors.flagshipEvent.photos[index];
  return (
    <div className="inspect">
      <button
        aria-label={zoom ? "Zoom out" : "Zoom in"}
        onClick={() => toggle(!zoom)}
        className="round"
      >
        {zoom ? <ZoomOut /> : <ZoomIn />}
      </button>
      <div>
        <img
          className={zoom ? "zoom" : ""}
          src={item.img}
          alt={item.caption}
          onClick={() => toggle(!zoom)}
        />
      </div>
      <p>{item.caption}</p>
    </div>
  );
}
export function Honors() {
  return (
    <>
      <h3>Recognition</h3>
      <p>
        {honors.flagshipEvent.name} · {honors.flagshipEvent.team}
      </p>
      {honors.flagshipEvent.wins.map((x) => (
        <p key={x.theme}>
          {x.badge} · {x.theme} · {x.sponsor}
        </p>
      ))}
      {honors.otherHonors.map((x) => (
        <p key={x.event}>
          {x.event} · {x.title}
        </p>
      ))}
      <h3>Certifications</h3>
      {certificates.map((x) => (
        <p key={x.title}>
          {x.title} · {x.issuer} · {x.date}
        </p>
      ))}
    </>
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
export function Recruiter({ open }) {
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
      <Honors />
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

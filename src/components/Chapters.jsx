import React, { useState } from "react";
import { ArrowUpRight, ZoomIn, ZoomOut, Download, Copy } from "lucide-react";
import {
  PERSONAL_INFO as me,
  HACKATHONS_DATA as honors,
  EXPERIENCE_DATA as jobs,
  EDUCATION_DATA as schools,
  CERTIFICATIONS_DATA as certificates,
  TESTIMONIAL,
  PRIMARY,
  modes,
  skillNames,
  benchmark,
} from "../data/portfolioData";
import { work, jump } from "../experience/data";
import { isFirebaseConfigured } from "../lib/firebase";
import { saveContactMessage } from "../services/contactService";
export function Inspect({ index }) {
  const [zoom, toggle] = useState(false);
  const e = honors.flagshipEvent,
    item = e.photos[index];
  return (
    <article className="inspect">
      <div className="inspectTop">
        <span className="chapter">
          {index ? "Event gallery" : "Award documents"}　 /　 {e.name}
        </span>
        <button
          type="button"
          aria-label={zoom ? "Zoom out" : "Zoom in"}
          onClick={() => toggle(!zoom)}
          className="round"
        >
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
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
        {!index && (
          <>
            <p>{e.citation}</p>
            <p className="inspectSub">{e.signatories}</p>
          </>
        )}
      </div>
    </article>
  );
}
export function Quote() {
  return (
    <blockquote className="founder">
      “{TESTIMONIAL.quote}”
      <cite>
        {TESTIMONIAL.author}, {TESTIMONIAL.organization}
      </cite>
    </blockquote>
  );
}
export function Reach({ social = true }) {
  const [result, set] = useState("");
  return (
    <div className="reach">
      <div className="reachRow">
        <a
          className="magnet"
          onPointerMove={(e) => {
            const a = e.currentTarget;
            a.style.transform =
              "translate(" +
              (e.clientX - a.getBoundingClientRect().left - a.offsetWidth / 2) *
                0.045 +
              "px,0)";
          }}
          onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
          href={"mailto:" + me.email}
        >
          {me.email}
        </a>
        <button
          type="button"
          onClick={async () =>
            set((await copyEmail()) ? "Copied" : "Select address")
          }
        >
          <Copy size={14} />
          <span aria-live="polite">{result || "Copy email"}</span>
        </button>
      </div>
      <div className="reachRow">
        <a href={modes.tel}>{me.phone}</a>
        <a href={modes.wa} rel="noreferrer" target="_blank">
          WhatsApp ↗
        </a>
      </div>
      <p>{me.location}</p>
      <strong className="available">{me.status}</strong>
      <p>{me.availability.join(" · ")}</p>
      <p>
        {me.preferences.slice(0, 2).join(" · ")}
        <br />
        {me.preferences[2]}
      </p>
      {social && <Socials />}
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
export function Recruiter({ open, show, close, archive }) {
  const e = honors.flagshipEvent;
  return (
    <article className="profile pitch">
      <div className="kicker">Recruiter overview　 /　 30-second pitch</div>
      <h2>{me.name}</h2>
      <h4>{me.title}</h4>
      <div className="pitchHead">
        <Reach />
        <div>
          <a className="primary" href={me.resumeUrl} download>
            Download résumé <Download size={16} />
          </a>
          <a
            className="textLink"
            href={me.liveUrl}
            target="_blank"
            rel="noreferrer"
          >
            Portfolio website ↗
          </a>
          <button className="textLink" onClick={archive}>
            Certifications ({certificates.length}) ↗
          </button>
          <button className="textLink" onClick={() => show("message")}>
            Get in touch ↗
          </button>
        </div>
      </div>
      <div className="highlights">
        {[
          [
            "Data Engineering at Scale",
            benchmark.rows +
              " rows in " +
              benchmark.hop +
              "s with Apache Hop, compared with " +
              benchmark.pdi +
              "s in PDI.",
          ],
          ["Frontend Performance Improvement", jobs[2].bullets[1]],
          [
            "Double First Prize Winner",
            "Two tracks at SRINATHON 2.0, a national hackathon with approximately 300 teams.",
          ],
          [
            "B.E. Computer Science",
            schools[0].institution + " · " + schools[0].status,
          ],
        ].map(([a, b]) => (
          <section key={a}>
            <strong>{a}</strong>
            <p>{b}</p>
          </section>
        ))}
      </div>
      <h3>Primary stack</h3>
      <div className="tokens">
        {PRIMARY.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <details>
        <summary>All {skillNames.length} skills</summary>
        <p>{skillNames.join(" · ")}</p>
      </details>
      <h3>Experience</h3>
      {jobs.map((j) => (
        <details key={j.company}>
          <summary>
            {j.company}
            <small>
              {j.company.startsWith("Stellapps")
                ? "Data Engineering Intern"
                : j.role}{" "}
              · {j.location} · {j.duration}
            </small>
          </summary>
          <ul>
            {j.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </details>
      ))}
      <Quote />
      <h3>Education</h3>
      {schools.map((s) => (
        <p key={s.degree}>
          <strong>{s.degree}</strong> · {s.status}
          <br />
          {s.institution} · {s.duration}
        </p>
      ))}
      <h3>Projects / {work.length}</h3>
      <div className="pitchWork">
        {work.map((p, i) => (
          <button key={p.id} onClick={() => open(i)}>
            <img src={p.image} alt="" loading="lazy" />
            {p.title} ↗
          </button>
        ))}
      </div>
      <details>
        <summary>Achievements</summary>
        <p>
          {e.name} · {e.team}
        </p>
        {e.wins.map((w) => (
          <p key={w.theme}>
            {w.badge} · {w.sponsor} · {w.theme}
          </p>
        ))}
        {honors.otherHonors.map((o) => (
          <p key={o.event}>
            {o.event} · {o.desc}
          </p>
        ))}
        <button onClick={() => show("inspect0")}>View Award Documents ↗</button>
      </details>
      <button className="primary" onClick={archive}>
        Certifications ({certificates.length}) ↗
      </button>
      <div className="reachRow">
        {["skills", "projects", "experience", "hackathons", "contact"].map(
          (k, i) => (
            <button
              key={k}
              onClick={() => {
                close();
                requestAnimationFrame(() => jump(k));
              }}
            >
              {["Engineering", "Work", "Experience", "Awards", "Contact"][i]} ↗
            </button>
          ),
        )}
      </div>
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
      <Reach />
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

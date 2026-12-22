import React, { useEffect, useState } from "react";
import { ArrowUpRight, Download, ArrowDown } from "lucide-react";
import {
  PERSONAL_INFO as me,
  HACKATHONS_DATA as honors,
  EXPERIENCE_DATA as jobs,
  CERTIFICATIONS_DATA as certs,
  HERO_DATA as hero,
  ABOUT_DATA as bio,
} from "../data/portfolioData";
import { jump, journey, fmt } from "../experience/data";
import { z } from "../experience/control";
import { Reach, Quote, Socials } from "./Chapters";
export function Introduction({ show, reduced }) {
  const [role, change] = useState(0),
    [panel, toggle] = useState(false);
  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => change((r) => (r + 1) % 3), 3300);
    return () => clearInterval(timer);
  }, [reduced]);
  return (
    <>
      <section className="openingCopy" data-scroll="">
        <div className="kicker role">
          <span key={role}>{hero.roles[role]}</span>
        </div>
        <h1>
          {hero.headline.line1}
          <br />
          {hero.headline.line2Prefix}
          <em>{hero.headline.line2Highlight}</em>
        </h1>
        <strong>{me.title}</strong>
        <div className="sub">{me.subTitle}</div>
        <p>{hero.bio}</p>
        <div className="act">
          <a className="resume" href={me.resumeUrl} download>
            Résumé <Download size={14} />
          </a>
          <button className="under" onClick={() => show("message")}>
            Contact <ArrowUpRight size={14} />
          </button>
        </div>
      </section>
      <aside className="numbers">
        {hero.stats.slice(0, 3).map((x) => (
          <div key={x.label}>
            <b>{x.value}</b>
            <span>{x.label}</span>
          </div>
        ))}
        <button onClick={() => toggle(!panel)}>Design. Develop. Test. ↗</button>
      </aside>
      {panel && (
        <div className="process" data-scroll="">
          <img src={hero.skillsPhoto} alt="Shiyab" />
          <div>
            <button className="under" onClick={() => toggle(false)}>
              ← Back
            </button>
            <h2>Design. Develop. Test.</h2>
            <p>From first sketch to working software.</p>
            <p>{hero.bio}</p>
            <p>{hero.scriptMotto}</p>
            <em>
              {hero.stats[3].value} {hero.stats[3].label}
            </em>
            <button className="under" onClick={() => show("message")}>
              {hero.taglinePrompt} ↗
            </button>
          </div>
        </div>
      )}
      <button className="startHint" onClick={() => jump("about")}>
        <ArrowDown size={14} /> Scroll to explore
      </button>
    </>
  );
}
export function Biography({ i }) {
  const n = Math.min(2, Math.floor(i / 3)),
    [expanded, read] = useState(false);
  function seek(j) {
    z.goal = j / 2;
    if (document.documentElement.dataset.motion === "off") z.about = z.goal;
  }
  return (
    <div className="story" data-scroll="">
      <div className="storyMenu">
        {["Origins", "Practice", "Creative"].map((name, j) => (
          <button
            key={name}
            aria-pressed={n === j}
            onClick={() => {
              seek(j);
              read(false);
            }}
          >
            {fmt(j + 1)} {name}
          </button>
        ))}
        <button aria-expanded={expanded} onClick={() => read(!expanded)}>
          {expanded ? "Close ×" : "Full story ↗"}
        </button>
      </div>
      <div className="storyText" key={n}>
        <img
          className="storyInset"
          src={[bio.quotePhoto, bio.workspacePhoto, bio.skillsPhoto][n]}
          alt="Shiyab"
        />
        {n === 0 ? (
          <h1>{bio.headline}</h1>
        ) : n === 1 ? (
          <h1>From web apps to data pipelines</h1>
        ) : (
          <h1>Design, film &amp; hackathons</h1>
        )}
        <p>{bio.story[n]}</p>
        <blockquote>“{bio.quote}”</blockquote>
      </div>
      {expanded && (
        <section className="fullStory" tabIndex="0" data-scroll="">
          <h2>{me.name}</h2>
          <h3>{bio.headline}</h3>
          {bio.story.map((p, j) => (
            <p key={p}>
              <img
                src={[bio.quotePhoto, bio.workspacePhoto, bio.skillsPhoto][j]}
                alt=""
              />
              {p}
            </p>
          ))}
          <p>{jobs[2].bullets[1]}</p>
          {bio.metrics.map((m) => (
            <div className="metric" key={m.value}>
              <b>{m.value}</b> {m.label} · {m.context}
            </div>
          ))}
          <div className="tokens">
            {bio.principles.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <p>
            Tools · React, Node.js, PostgreSQL
            <br />
            Exploring · Voice AI, WebRTC, ETL
          </p>
        </section>
      )}
    </div>
  );
}
export const dates = ["2020", "2022", "Jan ’26", "Jul ’26", "Oct ’26"];
const intros = [
  "Physics, chemistry, mathematics and computer science formed my foundation for engineering.",
  "I studied computer science and built a healthcare capstone combining voice AI with video consultations.",
  "I worked on a real estate platform, from property search to responsive dashboards.",
  "I worked directly with a UAE team on their website, search visibility and backend.",
  "I test software and work on PostgreSQL data pipelines and ETL migration.",
];
const tech = [
  "PCMC",
  "Computer Science & Engineering",
  "React · Tailwind · Node.js · Express · MongoDB",
  "UI/UX · Responsive design · SEO · Backend",
  "PostgreSQL · Apache Hop · Pentaho · Linux · Docker · Python",
];
export function Career({ job: k, setJob, show }) {
  const item = journey[k],
    job = jobs[4 - k];
  const [selected, highlight] = useState(null),
    [result, toggle] = useState(false);
  function pick(j) {
    highlight(j);
    document.getElementById("duty" + j)?.scrollIntoView({ block: "nearest" });
  }
  useEffect(() => {
    highlight(null);
    toggle(false);
  }, [k]);
  return (
    <>
      {k === 4 && (
        <div className="objectHits">
          {[1, 0, 3].map((j, i) => (
            <button
              key={j}
              tabIndex={-1}
              className="objectHit"
              aria-label={
                ["Inspect database", "Inspect data flow", "Inspect QA monitor"][
                  i
                ]
              }
              onMouseEnter={() => {
                if (matchMedia("(hover:hover)").matches) highlight(j);
              }}
              onClick={() => pick(j)}
            />
          ))}
        </div>
      )}
      <div className="switchRail">
        {dates.map((x, j) => (
          <button key={x} aria-pressed={j === k} onClick={() => setJob(j)}>
            {x}
          </button>
        ))}
      </div>
      <section className="stageText" data-scroll="" key={k}>
        <div className="stageLead">
          <div className="kicker">{item.when}</div>
          <h1>{item.name}</h1>
          <h2>{item.role}</h2>
          <p>
            {job
              ? job.location
              : ["Puttur, Karnataka", "Moodbidri, Karnataka"][k]}{" "}
            ·{" "}
            {
              [
                "Education",
                "Education",
                "Internship",
                "Freelance",
                "Internship",
              ][k]
            }
          </p>
          <p>{intros[k]}</p>
          <strong>{tech[k]}</strong>
          {!job && <div className="completion">{item.info[0]}</div>}
          {k === 4 && (
            <button className="under" onClick={() => show("pipeline")}>
              Run the ETL demo ↗
            </button>
          )}
          {k === 2 && (
            <button className="under" onClick={() => toggle(!result)}>
              Explore +25% ↗
            </button>
          )}
          {k === 2 && result && (
            <div className="comparison">
              Responsiveness · relative change
              <div />
              <div />
              {job.bullets[1]}
            </div>
          )}
        </div>
        <div className="stageNotes" data-scroll="" tabIndex="0">
          {job ? (
            <>
              <div className="kicker">
                Responsibilities　 /　 0{item.info.length}
              </div>
              {item.info.map((b, j) => (
                <p key={b} id={"duty" + j} data-focus={j === selected}>
                  <b>{fmt(j + 1)}</b>
                  {b}
                </p>
              ))}
              {k === 3 && <Quote />}
            </>
          ) : (
            <>
              <div className="kicker">Qualification</div>
              <h2>{item.info[0]}</h2>
              <p>
                {item.role} · {item.when}
              </p>
              {k === 1 && (
                <button className="under" onClick={() => jump("projects")}>
                  Explore my capstone ↗
                </button>
              )}
            </>
          )}
        </div>
      </section>
      {k === 4 && (
        <div className="hotpoints">
          {[
            ["PostgreSQL", 1],
            ["ETL", 0],
            ["Testing", 3],
          ].map(([label, j]) => (
            <button
              key={label}
              onMouseEnter={() => {
                if (matchMedia("(hover:hover)").matches) pick(j);
              }}
              onFocus={() => highlight(j)}
              onClick={() => pick(j)}
              aria-pressed={selected === j}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
export function Awards({ award: k, setAward, archive, show }) {
  const e = honors.flagshipEvent,
    all = [e, ...honors.otherHonors],
    o = all[k];
  return (
    <>
      <div className="switchRail prizeRail">
        <button onClick={() => setAward(0)} aria-pressed={k === 0}>
          Achievements
        </button>
        <button className="certLink" onClick={archive}>
          Certifications ({certs.length}) ↗
        </button>
      </div>
      <section className="stageText awardsPage" data-scroll="" key={k}>
        <div className="stageLead">
          <div className="kicker">{k ? o.org : e.date}</div>
          <h1>{k ? o.event : e.name}</h1>
          <h2>{k ? o.title : "Two first prizes"}</h2>
          {k ? (
            <p>{o.desc}</p>
          ) : (
            <>
              <p>
                {e.team} · {e.scale}
                <br />
                {e.organizer}
              </p>
              <div className="awardTracks">
                {e.wins.map((w, j) => (
                  <div className="prize" key={w.theme}>
                    <strong>
                      {fmt(j + 1)}　{w.sponsor}
                    </strong>
                    <span>{w.theme}</span>
                  </div>
                ))}
              </div>
              <details>
                <summary>Team quote &amp; citation</summary>
                <blockquote>“{e.quote}”</blockquote>
                <p>{e.citation}</p>
                <p>{e.signatories}</p>
              </details>
            </>
          )}
        </div>
        <div className="stageNotes" data-scroll="">
          <div className="kicker">Achievements　 /　 {fmt(k + 1)}</div>
          <div className="honorBrief">
            {all.map((a, i) => (
              <button
                key={i}
                aria-pressed={k === i}
                onClick={() => setAward(i)}
              >
                <strong>
                  {
                    [
                      e.name,
                      "YENSPECTRUM 2024",
                      "Unfold 2024",
                      "ISTE Karnataka 2025",
                    ][i]
                  }
                </strong>
                <span>
                  {
                    [
                      "Double first prize",
                      "First prize · UI/UX design",
                      "Selected · Web3 hackathon",
                      "Second place · Startup pitch",
                    ][i]
                  }
                </span>
              </button>
            ))}
          </div>
          <div className="evidence">
            {["View Award Documents", "Event gallery"].map((x, j) => (
              <button
                className="under"
                key={x}
                onClick={() => show("inspect" + j)}
              >
                <img src={e.photos[j].img} alt="" />
                {x} ↗
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export function Contact({ show }) {
  return (
    <section className="stageText closing" data-scroll="">
      <div className="stageLead">
        <div className="kicker">{me.name}</div>
        <h1>
          Let’s work <em>together.</em>
        </h1>
        <Reach social={false} />
        <div className="act">
          <button className="resume" onClick={() => show("message")}>
            Message <ArrowUpRight size={16} />
          </button>
          <a className="under" href={me.resumeUrl} download>
            Résumé <Download size={14} />
          </a>
        </div>
      </div>
      <div className="stageNotes">
        <div className="kicker">Elsewhere</div>
        <Socials />
      </div>
      <footer>
        © {new Date().getFullYear()} {me.name}. All rights reserved.
      </footer>
    </section>
  );
}

import { BookOpen, GraduationCap, Building2, Code2, Database, Trophy, PenTool, Boxes, Mic2 } from "lucide-react";
function Medal({index}){
  const Mark=[BookOpen,GraduationCap,Building2,Code2,Database,Trophy,PenTool,Boxes,Mic2][index];
  return <div className="medallion" aria-hidden="true" key={index}><Mark strokeWidth={1.2}/><span>{index<5?"EXPERIENCE":"AWARDS"}　/　0{index<5?index+1:index-4}</span></div>
}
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
import StudioFallback from "./StudioFallback";
export function Introduction({reduced}) {
  return (
    <>
      <StudioFallback reduced={reduced}/>
      <div className="turnSurface" title="Drag the stage to rotate" aria-hidden="true" />
      <section className="studioRole">
        <div className="studioName" aria-hidden="true"><span className="ruleRed" aria-hidden="true"/>{me.name}</div>
        <h1><span className="sr-only">Mohammad Shiyabuddeen, </span>Full-stack<br/> developer</h1>
        <div className="studioActions">
          <button onClick={()=>jump("projects")}>View work <ArrowUpRight /></button>
          <a href={me.resumeUrl} download>Résumé <ArrowDown /></a>
        </div>
      </section>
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
            <span>{fmt(j + 1)} </span>{name}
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
          <h1>Hi, I’m Shiyab.</h1>
        ) : n === 1 ? (
          <h1>From web apps to data pipelines</h1>
        ) : (
          <h1>Design, film &amp; hackathons</h1>
        )}
        <p>{[
          "I’m a full-stack developer from Puttur, now based in Bengaluru. My team built a healthcare app that brings voice consultations, appointment booking and video calls together.",
          "At Stellapps, I test software and work with PostgreSQL and ETL pipelines. I also build real-time web apps with React, Node.js and WebRTC.",
          "I love the part of a hackathon where a rough sketch becomes something people can try. My team won two first prizes at SRINATHON 2.0."
        ][n]}</p>
        <button className="skillJump" onClick={()=>jump("skills")}>Explore skills <ArrowUpRight size={16}/></button>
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
      <Medal index={k}/><div className="switchRail chronology">
        {dates.map((x, j) => (
          <button key={x} aria-pressed={j === k} onClick={() => setJob(j)}>
            {x}<small>{["Science","Engineering","Internship","Freelance","Stellapps"][j]}</small>
          </button>
        ))}
      </div>
      <section className="stageText" data-scroll="" key={k}>
        <div className="stageLead" data-scroll="">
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
          <button className="skillJump" onClick={()=>jump("hackathons")}>Awards &amp; certificates <ArrowUpRight size={15}/></button>
          <div className="stackList">{tech[k].split(" · ").map(t=><span key={t}>{t}</span>)}</div>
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
      <Medal index={5+k}/>
      <div className="switchRail prizeRail">
        <button onClick={() => setAward((k+1)%all.length)} aria-label="Next achievement">
          Award {k+1} / {all.length} →
        </button>
        <button className="certLink" onClick={archive}>
          Certifications ({certs.length}) ↗
        </button>
      </div>
      <div className="eventTabs">{all.map((a,i)=><button key={i} onClick={()=>setAward(i)} aria-pressed={i===k}>{["Srinathon","Yenspectrum","Unfold","ISTE"][i]}</button>)}</div>
      <section className="stageText awardsPage" data-scroll="" key={k}>
        <div className="stageLead" data-scroll="">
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
          {k===0 && <div className="evidence">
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
          </div>}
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

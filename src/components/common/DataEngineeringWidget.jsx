import React, { useEffect, useState } from "react";
import { benchmark as b } from "../../data/portfolioData";
const source = [
  ["P01", 14],
  ["P02", 3],
  ["P03", null],
  ["P04", 8],
  ["P05", 13],
  ["P06", -1],
];
const valid = source.filter(([id, n]) => n != null && n >= 0);
const normalized = valid.map(([id, n]) => [id, n * 1000]);
const sum = normalized.reduce((s, [id, n]) => s + n, 0);
const stages = [
  [
    "Source database",
    "Fictional readings in kilograms",
    "SELECT id, kg FROM sample_readings;",
    source,
  ],
  [
    "Extraction",
    "Read a batch into staging",
    "INSERT INTO staging SELECT id, kg FROM sample_readings;",
    source,
  ],
  [
    "Validation",
    "Reject missing or negative readings",
    "SELECT * FROM staging WHERE kg IS NOT NULL AND kg >= 0;",
    valid,
  ],
  [
    "Transformation",
    "Convert kilograms to grams",
    "SELECT id, kg * 1000 AS grams FROM staging WHERE kg >= 0;",
    normalized,
  ],
  [
    "Target database",
    "Write validated records by ID",
    "INSERT INTO clean_readings SELECT id, kg * 1000 FROM staging WHERE kg >= 0 ON CONFLICT (id) DO UPDATE SET grams = EXCLUDED.grams;",
    normalized,
  ],
  [
    "Reporting",
    "Reconcile the total in grams",
    "SELECT COUNT(*) AS valid, SUM(grams) AS total FROM clean_readings;",
    [[valid.length + " valid", sum]],
  ],
];
function Model({ selected, running }) {
  return (
    <svg
      viewBox="0 0 580 91"
      className="flowModel"
      role="img"
      aria-label="Records move from the source through extraction, validation and transformation into a target and report"
    >
      <defs>
        <linearGradient id="mint">
          <stop stopColor="#1d5675" />
          <stop offset=".35" stopColor="#42c6cb" />
          <stop offset="1" stopColor="#10445a" />
        </linearGradient>
      </defs>
      <path
        fill="none"
        stroke="#36768e"
        strokeWidth="2"
        strokeDasharray="3 4"
        d="M48 55H530"
      />
      {stages.map(([name], i) => (
        <g
          key={name}
          transform={"translate(" + (48 + i * 96) + ",48)"}
          opacity={i === selected ? 1 : 0.61}
        >
          <path
            d="M-41 15l41 21 41-21-41-22Z"
            fill="#082940"
            stroke={i === selected ? "#55e6e0" : "#36778b"}
          />
          {i === 0 || i === 4 ? (
            [-15, -2, 11].map((y, j) => (
              <g key={j} transform={"translate(0," + (11 - 13 * j) + ")"}>
                <path d="M-21 -10v11a21 7 0 1 0 42 0v-11" fill="url(#mint)" />
                <ellipse
                  cy="-10"
                  rx="21"
                  ry="7"
                  fill="#1b5e79"
                  stroke="#80fafa"
                />
              </g>
            ))
          ) : i === 5 ? (
            [0, 1, 2].map((j) => (
              <rect
                key={j}
                x={-21 + j * 16}
                y={3 - j * 16}
                width="12"
                height={16 + j * 13}
                fill="url(#mint)"
              />
            ))
          ) : (
            <g>
              <path
                d="M-21 -19L0 -30 21 -19 21 9 0 20 -21 9Z"
                fill="url(#mint)"
              />
              <path
                stroke="#94ffff"
                fill="none"
                d="M-21 -19L0 -9 21 -19M0 -9V20"
              />
              <path
                transform="translate(0,-4)"
                stroke="white"
                strokeWidth="3.4"
                strokeLinejoin="round"
                fill="none"
                d={
                  [
                    "",
                    "M0 -7V12M-8 3L0 12 8 3",
                    "M-10 0L-2 9 11 -7",
                    "M-10 5L-1 -5 7 4M-1 5L9 -5",
                  ][i]
                }
              />
            </g>
          )}
          {running && i === selected && i < 5 && (
            <circle className="parcel" cx="26" cy="6" r="3.5" fill="#6dffe8" />
          )}
        </g>
      ))}
    </svg>
  );
}
export default function Pipeline() {
  const [selected, choose] = useState(0),
    [progress, advance] = useState(-1);
  const running = progress >= 0 && progress < 6;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => {
      advance(progress + 1);
      choose(Math.min(5, progress + 1));
    }, 900);
    return () => clearTimeout(timer);
  }, [progress]);
  const [name, desc, sql, rows] = stages[selected];
  return (
    <article className="lab">
      <div className="kicker">Data engineering　/　 ETL simulation</div>
      <h2>From source to report</h2>
      <p>
        At Stellapps I worked on migrating Pentaho PDI 9.1 pipelines to Apache
        Hop 2.19.0. Explore the steps here using six fictional PostgreSQL
        records.
      </p>
      <div className="labActions">
        <button
          className="primary"
          disabled={running}
          onClick={() => {
            choose(0);
            advance(0);
          }}
        >
          {running
            ? "Running…"
            : progress === 6
              ? "Run again ↻"
              : "Run Pipeline →"}
        </button>
        <span role="status">
          {progress === 6 ? "Complete" : running ? "Processing" : "Ready"}　
          {Math.round((Math.max(progress, 0) / 6) * 100)}%
        </span>
        <progress max="6" value={Math.max(0, progress)} />
      </div>
      <Model {...{ selected, running }} />
      <div className="flow">
        {stages.map(([title], j) => (
          <button
            key={title}
            disabled={running}
            aria-pressed={selected === j}
            onClick={() => choose(j)}
          >
            <small>
              0{j + 1} {progress > j ? "✓" : ""}
            </small>
            {title}
          </button>
        ))}
      </div>
      <div className="labView">
        <div key={selected}>
          <strong>{name}</strong>
          <p>{desc}</p>
          <code
            tabIndex={0}
            onClick={(e) => {
              const r = document.createRange();
              r.selectNodeContents(e.currentTarget);
              getSelection().removeAllRanges();
              getSelection().addRange(r);
            }}
          >
            {sql}
          </code>
        </div>
        <div className="readings" key={name}>
          {rows.map(([id, n], j) => (
            <div key={id} style={{ animationDelay: j * 55 + "ms" }}>
              <span>{id}</span>
              <span>{n ?? "NULL"}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="counts">
        Input {source.length}　 /　 Rejected{" "}
        {progress >= 3 ? source.length - valid.length : "—"}　 /　 Output{" "}
        {progress >= 5 ? valid.length : "—"}
      </div>
      <details>
        <summary>Scheduling · Linux Cron &amp; Docker</summary>
        <p>Illustrative daily run at 02:00 on Ubuntu</p>
        <code>0 2 * * * docker start -a sample-hop-job</code>
        <p>
          Use Hop Run to execute the workflow. Check the exit status and
          reconcile record counts before publishing a report.
        </p>
      </details>
      <section className="bench">
        <div className="kicker">Historical benchmark　 /　 {b.rows} rows</div>
        <h3>≈ {(b.pdi / b.hop).toFixed(2)}× processing speedup</h3>
        {[
          ["Pentaho PDI", b.pdi],
          ["Apache Hop", b.hop],
        ].map(([title, v]) => (
          <div key={title}>
            {title} · {v}s<i style={{ width: (v / b.pdi) * 100 + "%" }} />
          </div>
        ))}
        <p>
          Reported migration timings. The browser demo above uses a simulated
          clock.
        </p>
      </section>
    </article>
  );
}

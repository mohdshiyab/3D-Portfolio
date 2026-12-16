import React, { useState, useEffect } from "react";
import { Play, RotateCcw } from "lucide-react";
const rows = [
  ["a", "N", 8],
  ["a", "N", 8],
  ["b", "N", 3],
  ["c", "S", 6],
  ["d", "S", -1],
];
const regions = { N: "North", S: "South" };
const valid = rows.filter((r) => r[2] > 0);
const unique = [...new Map(valid.map((r) => [r[0], r])).values()];
const mapped = unique.map(([id, code, n]) => [id, regions[code], n]);
const result = Object.entries(
  mapped.reduce(
    (out, [, place, n]) => ({ ...out, [place]: (out[place] || 0) + n }),
    {},
  ),
);
const pipeline = [
  [
    "Extract",
    "Read five fictional orders. Each row contains an ID, a region and a quantity.",
    rows,
  ],
  [
    "Validate",
    "Reject the negative quantity before it affects the totals.",
    valid,
  ],
  ["Deduplicate", "Order a appeared twice. Keep one row per ID.", unique],
  [
    "Join",
    "Look up each region code in a second table and replace it with a name.",
    mapped,
  ],
  ["Aggregate", "Group the rows by region and sum their quantities.", result],
  [
    "Load",
    "Write two totals to an in-memory reporting table. This example uses no production data.",
    result,
  ],
];
export default function Pipeline() {
  const [step, set] = useState(0),
    [run, play] = useState(false);
  useEffect(() => {
    if (run) {
      const id = setTimeout(
        () => (step === 5 ? play(false) : set(step + 1)),
        1450,
      );
      return () => clearTimeout(id);
    }
  }, [run, step]);
  return (
    <div className="pipeline">
      <div className="chapter">Data engineering / Interactive demo</div>
      <h2>From orders to totals</h2>
      <div className="layers">
        {pipeline.map(([name], i) => (
          <button
            aria-pressed={i === step}
            key={name}
            onClick={() => {
              play(false);
              set(i);
            }}
          >
            <small>{fmtStage(i)}</small>
            {name}
          </button>
        ))}
      </div>
      <p aria-live="polite">{pipeline[step][1]}</p>
      <table>
        <thead>
          <tr>
            {(step < 4
              ? ["Order", "Region", "Quantity"]
              : ["Region", "Total"]
            ).map((s) => (
              <th key={s}>{s}</th>
            ))}
          </tr>
        </thead>
        <tbody key={step}>
          {pipeline[step][2].map((row, i) => (
            <tr key={i}>
              {row.map((x, j) => (
                <td key={j}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <button
        className="primary"
        onClick={() => {
          if (run) play(false);
          else {
            if (step === 5) set(0);
            play(true);
          }
        }}
      >
        {run ? "Pause" : "Run pipeline"}
        <Play size={15} />
      </button>
      <button
        className="round"
        aria-label="Reset pipeline"
        onClick={() => {
          set(0);
          play(false);
        }}
      >
        <RotateCcw />
      </button>
    </div>
  );
}
function fmtStage(i) {
  return "0" + (i + 1);
}

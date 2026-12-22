"use client";

import { useState } from "react";
import type { ProjectSandboxKey } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectSandbox({ sandboxKey }: { sandboxKey: ProjectSandboxKey }) {
  if (sandboxKey === "copo") return <CopoSandbox />;
  if (sandboxKey === "logic-looper") return <LogicLooperSandbox />;
  return <DiseaseSandbox />;
}

function CopoSandbox() {
  const [selectedCourse, setSelectedCourse] = useState<"CS301" | "CS402">("CS301");
  const data =
    selectedCourse === "CS301"
      ? {
          name: "Data Structures & Algorithms",
          students: 64,
          direct: "84.6%",
          poAvg: "2.62 / 3.0",
          bars: [
            { label: "CO1", pct: 88, color: "#00C9FF" },
            { label: "CO2", pct: 76, color: "#818CF8" },
            { label: "CO3", pct: 91, color: "#10B981" },
            { label: "CO4", pct: 82, color: "#38BDF8" },
          ],
        }
      : {
          name: "Database Management Systems",
          students: 58,
          direct: "89.2%",
          poAvg: "2.74 / 3.0",
          bars: [
            { label: "CO1", pct: 92, color: "#00C9FF" },
            { label: "CO2", pct: 85, color: "#818CF8" },
            { label: "CO3", pct: 89, color: "#10B981" },
            { label: "CO4", pct: 90, color: "#38BDF8" },
          ],
        };

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0b0d13] p-4 text-left text-neutral-100 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-indigo-400">
            OBE Workspace · Live Preview
          </p>
          <p className="text-xs font-semibold text-white sm:text-sm">
            {selectedCourse} — {data.name}
          </p>
        </div>
        <div className="flex gap-1 rounded-md border border-white/10 bg-white/5 p-0.5 font-mono text-[10px]">
          {(["CS301", "CS402"] as const).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setSelectedCourse(code)}
              className={cn(
                "rounded px-2 py-0.5 transition-colors",
                selectedCourse === code
                  ? "bg-indigo-500 text-white"
                  : "text-neutral-400 hover:text-white"
              )}
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      <div className="my-3 grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
          <p className="font-mono text-[10px] text-neutral-400">Students</p>
          <p className="mt-1 text-base font-bold text-white sm:text-lg">
            {data.students}
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
          <p className="font-mono text-[10px] text-neutral-400">Direct CO</p>
          <p className="mt-1 text-base font-bold text-emerald-400 sm:text-lg">
            {data.direct}
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
          <p className="font-mono text-[10px] text-neutral-400">PO Avg</p>
          <p className="mt-1 text-base font-bold text-indigo-400 sm:text-lg">
            {data.poAvg}
          </p>
        </div>
      </div>

      <div className="space-y-2 rounded-lg border border-white/10 bg-white/[0.02] p-3">
        {data.bars.map((bar) => (
          <div key={bar.label} className="flex items-center gap-2.5">
            <span className="w-7 font-mono text-[10px] text-neutral-400">
              {bar.label}
            </span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
              />
            </div>
            <span className="w-8 text-right font-mono text-[10px] text-neutral-300">
              {bar.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const initialMatrix = [
  [1, 0, 3, 4],
  [3, 4, 0, 2],
  [2, 1, 4, 0],
  [0, 3, 2, 1],
];

const solutionMatrix = [
  [1, 2, 3, 4],
  [3, 4, 1, 2],
  [2, 1, 4, 3],
  [4, 3, 2, 1],
];

function LogicLooperSandbox() {
  const [grid, setGrid] = useState<number[][]>(initialMatrix.map((r) => [...r]));

  const cycleCell = (r: number, c: number) => {
    if (initialMatrix[r][c] !== 0) return;
    setGrid((prev) =>
      prev.map((row, ri) =>
        row.map((val, ci) => (ri === r && ci === c ? (val % 4) + 1 : val))
      )
    );
  };

  const solved = grid.every((row, r) =>
    row.every((val, c) => val === solutionMatrix[r][c])
  );

  return (
    <div className="flex h-full w-full flex-col items-center justify-between bg-[#090d10] p-4 text-neutral-100 sm:p-5">
      <div className="flex w-full items-center justify-between border-b border-white/10 pb-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
            4×4 Number Matrix · Seeded Engine
          </p>
          <p className="text-xs font-semibold text-white">
            Tap empty cells to solve today&apos;s matrix
          </p>
        </div>
        <button
          type="button"
          onClick={() => setGrid(initialMatrix.map((r) => [...r]))}
          className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-neutral-300 hover:bg-white/10"
        >
          Reset
        </button>
      </div>

      <div className="my-2 grid grid-cols-4 gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
        {grid.map((row, r) =>
          row.map((val, c) => {
            const fixed = initialMatrix[r][c] !== 0;
            return (
              <button
                key={`${r}-${c}`}
                type="button"
                onClick={() => cycleCell(r, c)}
                disabled={fixed}
                className={cn(
                  "flex size-9 items-center justify-center rounded-md border font-mono text-sm font-semibold transition-all sm:size-10",
                  fixed
                    ? "border-white/10 bg-white/10 text-neutral-200 cursor-default"
                    : val === solutionMatrix[r][c]
                    ? "border-emerald-500/60 bg-emerald-500/20 text-emerald-300"
                    : "border-white/15 bg-black/40 text-white hover:border-emerald-400/60"
                )}
              >
                {val === 0 ? "·" : val}
              </button>
            );
          })
        )}
      </div>

      <p className="font-mono text-[11px] text-neutral-400">
        {solved
          ? "Puzzle solved — 100% row, column & 2×2 box match!"
          : "Rule: Fill digits 1–4 without repeats in rows, columns, or 2×2 boxes"}
      </p>
    </div>
  );
}

const symptomPresets = [
  {
    label: "Rash + Itching",
    symptoms: ["itching", "skin_rash", "nodal_skin_eruptions"],
    prediction: "Fungal infection",
    precautions: ["Bath twice", "Use dettol or neem", "Keep infected area dry"],
  },
  {
    label: "Chills + High Fever",
    symptoms: ["chills", "vomiting", "high_fever", "sweating"],
    prediction: "Malaria",
    precautions: ["Consult nearest hospital", "Avoid oily food", "Use mosquito nets"],
  },
  {
    label: "Acidity + Chest Pain",
    symptoms: ["stomach_pain", "acidity", "ulcers_on_tongue"],
    prediction: "GERD",
    precautions: ["Avoid fatty spicy food", "Avoid lying down after eating", "Exercise"],
  },
];

function DiseaseSandbox() {
  const [idx, setIdx] = useState(0);
  const active = symptomPresets[idx];

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#090d14] p-4 text-left text-neutral-100 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
            Flask + RandomForestClassifier (100 trees)
          </p>
          <p className="text-xs font-semibold text-white">
            133 Severity-Weighted Symptoms → 41 Disease Classes
          </p>
        </div>
      </div>

      <div className="my-2 flex flex-wrap gap-1.5">
        {symptomPresets.map((preset, i) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "rounded-md border px-2 py-1 font-mono text-[10px] transition-colors",
              idx === i
                ? "border-sky-500/60 bg-sky-500/20 text-sky-200"
                : "border-white/10 bg-white/5 text-neutral-400 hover:text-white"
            )}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
          <p className="font-mono text-[10px] text-neutral-400">Input Vector</p>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {active.symptoms.map((s) => (
              <span
                key={s}
                className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-neutral-200"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
          <p className="font-mono text-[10px] text-neutral-400">
            Predicted Class &amp; Precautions
          </p>
          <p className="mt-1 text-sm font-semibold text-emerald-400">
            {active.prediction}
          </p>
          <p className="mt-1 font-mono text-[10px] text-neutral-400">
            {active.precautions.join(" · ")}
          </p>
        </div>
      </div>
    </div>
  );
}

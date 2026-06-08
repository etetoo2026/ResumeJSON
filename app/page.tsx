"use client";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import resumeData from "../resume.example.json";

type Resume = typeof resumeData;

export default function ResumePage() {
  const ref = useRef<HTMLDivElement>(null);
  const print = useReactToPrint({ content: () => ref.current });
  const r: Resume = resumeData;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
      <button onClick={print}
        className="mb-6 bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-500 print:hidden">
        Export PDF
      </button>
      <div ref={ref} className="bg-white w-[210mm] min-h-[297mm] shadow-lg p-12 text-gray-800 text-sm">
        <h1 className="text-3xl font-bold">{r.basics.name}</h1>
        <p className="text-gray-500 mt-1">{r.basics.label}</p>
        <div className="flex gap-4 text-xs text-gray-500 mt-1">
          <span>{r.basics.email}</span>
          <span>{r.basics.website}</span>
          <span>{r.basics.location.city}</span>
        </div>
        <p className="mt-4 text-gray-600 leading-relaxed">{r.basics.summary}</p>

        <Section title="Experience">
          {r.work.map((w, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between font-semibold">
                <span>{w.position} — {w.company}</span>
                <span className="text-gray-400 font-normal text-xs">{w.startDate} – {w.endDate}</span>
              </div>
              <ul className="mt-1 list-disc pl-4 text-gray-600 space-y-0.5">
                {w.highlights.map((h, j) => <li key={j}>{h}</li>)}
              </ul>
            </div>
          ))}
        </Section>

        <Section title="Education">
          {r.education.map((e, i) => (
            <div key={i} className="flex justify-between">
              <span>{e.studyType} in {e.area}, {e.institution}</span>
              <span className="text-gray-400 text-xs">{e.startDate} – {e.endDate}</span>
            </div>
          ))}
        </Section>

        <Section title="Skills">
          <div className="flex flex-wrap gap-2">
            {r.skills.map((s, i) => (
              <span key={i} className="bg-gray-100 px-2 py-0.5 rounded text-xs">{s.name}</span>
            ))}
          </div>
        </Section>

        <Section title="Projects">
          {r.projects.map((p, i) => (
            <div key={i}>
              <a href={p.url} className="font-medium text-blue-600 hover:underline">{p.name}</a>
              <span className="text-gray-500 ml-2">{p.description}</span>
            </div>
          ))}
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <h2 className="text-base font-bold border-b border-gray-200 pb-1 mb-3">{title}</h2>
      {children}
    </div>
  );
}

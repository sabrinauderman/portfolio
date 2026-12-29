import React from "react";

const ACCENT = "#3f8f8a";

const headline = [
  { value: "4 months", label: "from kickoff to launch" },
  { value: "3×", label: "faster than the ~1-year average for internal tools at Madbox" },
  { value: "2–10 → 1", label: "dashboards shared per test each day, replaced by one link" },
  { value: "1 day → 0", label: "after V1: new tests appear as soon as the test spreadsheet changes, instead of the next day" },
];

const learnings = [
  {
    title: "Trust Before Features",
    text: "Others wanted to launch. I held it for a week, because some numbers didn’t match Looker yet, and wrong data is what killed the previous dashboard.",
  },
  {
    title: "A Tool Is Only as Good as Its Inputs",
    text: "Most post-launch issues came from the spreadsheet feeding Test Hub. After V1, the pipeline moved from a daily refresh to running whenever that spreadsheet changed.",
  },
  {
    title: "Scope Is a Design Decision",
    text: "Creative tests were in the MVP. The creative and CPI table wasn’t, because that data already lived in another Madbox tool. Linking to it was enough.",
  },
];

function StatGrid({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {items.map((s) => (
        <div key={s.label} className="bg-white border border-gray-100 rounded-lg p-6 space-y-3">
          <p className="text-3xl font-light tracking-tight" style={{ color: ACCENT }}>
            {s.value}
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

export function TestHubImpact() {
  return (
    <div className="space-y-16">
      {/* Results */}
      <div>
        <h2 className="text-3xl font-light tracking-tight text-gray-900 mb-8">
          Results
        </h2>
        <StatGrid items={headline} />
        <p className="text-gray-600 leading-relaxed mt-8">
          Game Managers could read their own tests without asking the Analytics
          team, with every dashboard in one place.
        </p>
      </div>

      {/* v1.5 */}
      <div>
        <h2 className="text-3xl font-light tracking-tight text-gray-900 mb-8">
          Next: Live Games (v1.5)
        </h2>
        <p className="text-gray-600 leading-relaxed">
          v1.5 takes Test Hub from 50/50 tests to live games, which roll out
          gradually. It was in progress when I left.
        </p>
      </div>

      {/* Learnings */}
      <div>
        <h2 className="text-3xl font-light tracking-tight text-gray-900 mb-8">
          Key Learnings
        </h2>
        <div className="space-y-6">
          {learnings.map((l) => (
            <div key={l.title} className="bg-white border border-gray-100 rounded-lg p-8">
              <h4 className="font-medium text-gray-900 mb-3">{l.title}</h4>
              <p className="text-gray-600 leading-relaxed">{l.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stakeholder feedback */}
      <div>
        <h2 className="text-3xl font-light tracking-tight text-gray-900 mb-8">
          Stakeholder Feedback
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Our main stakeholder called it the fastest project launch at Madbox.
        </p>
      </div>
    </div>
  );
}

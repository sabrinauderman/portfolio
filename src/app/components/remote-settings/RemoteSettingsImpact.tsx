import React from "react";

const ACCENT = "#5b7fa6";

const result = [
  { value: "30", label: "real issues tested" },
  { value: "4", label: "caught by the old process" },
  { value: "26", label: "caught by the new validation" },
];

const success = [
  {
    icon: "🛡️",
    title: "Safe by Default",
    text: "No configuration reaches live players without the level of review its risk requires. Production stays locked until QA gives a verdict.",
    benefits: ["Broken configs caught before save", "No untested pushes", "Full audit trail"],
  },
  {
    icon: "⚡",
    title: "Review Where It Matters",
    text: "Each change gets the review its risk requires, so low-risk edits don’t wait and QA time goes to the changes that can actually break the game.",
    benefits: ["Review matched to risk", "QA focused on gameplay changes", "Rules owned by the team"],
  },
  {
    icon: "🧪",
    title: "A/B Tests You Can Trust",
    text: "Tests stay in sync with their baselines, flag when they drift out of date, and winners reach production without manual rework.",
    benefits: ["Out-of-date detection", "Faster setup and rollout", "Reliable results"],
  },
];

const learnings = [
  {
    title: "A Gate Only Works if It Blocks",
    text: "Every change went to QA, and QA had no time to test it all, so changes could go live without being marked as tested. In v5, saving is blocked until the problems are fixed.",
  },
  {
    title: "Safety Can’t Slow the Company Down",
    text: "A gate on every change would have recreated the “Tested” flag nobody used. The real design problem was deciding how much review each change needs, not adding more review.",
  },
  {
    title: "Incidents Make the Case",
    text: "Abstract pain points didn’t move priorities. Tracing live incidents back to specific gaps in the tool turned a redesign into a business case.",
  },
  {
    title: "Know Where Not to Use AI",
    text: "Running AI on every check would have cost too much, and fixed rules did the job. Claude is more useful one step later, helping a designer understand and fix an error.",
  },
];

export function RemoteSettingsImpact() {
  return (
    <div className="space-y-16">
      {/* Result */}
      <div>
        <h2 className="text-3xl font-light tracking-tight text-gray-900 mb-8">
          Result
        </h2>
        <p className="text-gray-600 leading-relaxed mb-8">
          Before shipping, we tested the new validation against 30 real issues.
          The old process caught 4 of them. The new validation caught 26.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {result.map((s) => (
            <div
              key={s.label}
              className="bg-white border border-gray-100 rounded-lg p-6 space-y-3"
            >
              <p
                className="text-3xl font-light tracking-tight"
                style={{ color: ACCENT }}
              >
                {s.value}
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Definition of Success */}
      <div>
        <h2 className="text-3xl font-light tracking-tight text-gray-900 mb-8">
          Definition of Success
        </h2>
        <p className="text-gray-600 leading-relaxed mb-8">
          Remote Settings hasn&apos;t shipped yet, so these results come from
          testing, not production. The redesign aims to make changing a live
          game safe without making it slow.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {success.map((s) => (
            <div
              key={s.title}
              className="bg-white border border-gray-100 rounded-lg p-8 space-y-4"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${ACCENT}1a` }}
              >
                <span className="text-2xl">{s.icon}</span>
              </div>
              <h3 className="text-xl font-light text-gray-900">{s.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{s.text}</p>
              <div className="pt-4 border-t border-gray-100">
                <p
                  className="text-xs uppercase tracking-wider mb-2"
                  style={{ color: ACCENT }}
                >
                  Benefits
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  {s.benefits.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Why It Matters */}
      <div>
        <h2 className="text-3xl font-light tracking-tight text-gray-900 mb-8">
          Why It Matters
        </h2>
        <p className="text-gray-600 leading-relaxed">
          To build the case, I traced live incidents back to gaps in the tool.
          The pattern was the same each time: a configuration change reached
          players without anyone catching it. Figures and incident details are
          confidential.
        </p>
      </div>

      {/* Learnings */}
      <div>
        <h2 className="text-3xl font-light tracking-tight text-gray-900 mb-8">
          Key Learnings
        </h2>
        <div className="space-y-6">
          {learnings.map((l) => (
            <div
              key={l.title}
              className="bg-white border border-gray-100 rounded-lg p-8"
            >
              <h4 className="font-medium text-gray-900 mb-3">{l.title}</h4>
              <p className="text-gray-600 leading-relaxed">{l.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Discovery */}
      <div>
        <h2 className="text-3xl font-light tracking-tight text-gray-900 mb-8">
          What I Heard in Discovery
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Designers weren&apos;t sure which revision
          was safe to use, and testing didn&apos;t get the time it needed.
        </p>
      </div>
    </div>
  );
}

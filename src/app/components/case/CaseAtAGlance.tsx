import React from "react";

type Props = {
  accent: string;
  /** Darker version of the accent, readable as small text on white. */
  accentText: string;
  problem: string;
  role: string;
  result: string;
  image: string;
  imageAlt: string;
};

/** Problem, role and result next to the main screen, shown before the tabs of a case. */
export function CaseAtAGlance({ accent, accentText, problem, role, result, image, imageAlt }: Props) {
  const rows: [string, string][] = [
    ["Problem", problem],
    ["My role", role],
  ];
  return (
    <section className="max-w-6xl mx-auto px-6 pb-16" aria-labelledby="at-a-glance">
      <div className="grid md:grid-cols-[2fr_3fr] gap-10 md:gap-12 items-center">
        <div className="space-y-6">
          <h2
            id="at-a-glance"
            className="text-xs uppercase tracking-wider"
            style={{ color: accentText }}
          >
            At a glance
          </h2>
          {rows.map(([label, text]) => (
            <div key={label} className="space-y-1">
              <h3 className="text-sm text-gray-500">{label}</h3>
              <p className="text-gray-700 leading-relaxed">{text}</p>
            </div>
          ))}
          <div className="border-l-4 pl-5 space-y-1" style={{ borderColor: accent }}>
            <h3 className="text-sm text-gray-500">Result</h3>
            <p className="text-xl font-light text-gray-900 leading-relaxed">{result}</p>
          </div>
        </div>
        <div
          className="aspect-[16/10] rounded-2xl overflow-hidden bg-white shadow-lg border border-gray-100"
          style={{ borderTop: `4px solid ${accent}` }}
        >
          <img src={image} alt={imageAlt} className="w-full h-full object-cover object-top" />
        </div>
      </div>
    </section>
  );
}

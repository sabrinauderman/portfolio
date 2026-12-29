import React from "react";
import { Screenshot } from "./Screenshot";
import settings from "@/assets/remote-settings/settings.jpg";

const ACCENT = "#5b7fa6";

const tiers = [
  {
    level: "Low risk",
    who: "Designer or Claude",
    color: "bg-emerald-800 text-white",
    example: "Changes that don\u2019t touch gameplay, like text and localization.",
    outcome: "A designer or Claude reviews it, so QA time isn\u2019t spent on it.",
  },
  {
    level: "Gameplay",
    who: "QA",
    color: "bg-red-50 text-red-700 border border-red-200",
    example: "Changes to what players do or experience in the live game.",
    outcome: "A QA person tests it. Production stays locked until the verdict.",
  },
];

export function RemoteSettingsAI() {
  return (
    <div className="space-y-24">
      {/* AI in the product */}
      <section className="space-y-10">
        <h2 className="text-3xl font-light tracking-tight text-gray-900">
          Where AI Helps, and Where It Doesn&apos;t
        </h2>
        <div className="space-y-6 text-gray-600 leading-relaxed">
          <p>
            Discovery showed that sending every change to QA would never stick,
            but sending none was how broken configs reached players. So the
            question became: <strong>who needs to look at this change?</strong>
          </p>
          <p>
            The check on save is <strong>fixed rules, not AI</strong>, because
            running AI on every check would have cost too much. Claude comes in
            after that: it helps designers understand and fix an error the
            rules found, and it can review low-risk changes so they don&apos;t
            wait for QA.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tiers.map((t) => (
            <div
              key={t.level}
              className="bg-white border border-gray-100 rounded-lg p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full ${t.color}`}
                >
                  {t.level}
                </span>
                <span className="text-xs uppercase tracking-wider text-gray-400">
                  Reviewed by {t.who}
                </span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {t.example}
              </p>
              <p className="text-sm text-gray-900 leading-relaxed pt-4 border-t border-gray-100">
                {t.outcome}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Ruleset */}
      <section className="space-y-8">
        <div className="space-y-4">
          <h3 className="text-2xl font-light text-gray-900">
            A ruleset the team owns
          </h3>
          <p className="text-gray-600 leading-relaxed">
            In the prototype, the risk rules are written in plain language and
            live in the game settings. Each team can add cases as they come up,
            reorder them, or switch them off, so people decide the policy.
          </p>
        </div>
        <Screenshot src={settings} alt="Risk ruleset settings from the prototype" />
      </section>

      {/* AI in the process */}
      <section className="space-y-10">
        <h2 className="text-3xl font-light tracking-tight text-gray-900">
          AI in My Process
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className="rounded-lg p-6 border"
            style={{ backgroundColor: `${ACCENT}0d`, borderColor: `${ACCENT}33` }}
          >
            <h4 className="font-medium text-gray-900 mb-3">
              Synthesizing discovery
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Claude helped me pull scattered feedback from Slack and Notion
              into one document, grouped by theme and status, which became the
              base for the problem definition.
            </p>
          </div>
          <div
            className="rounded-lg p-6 border"
            style={{ backgroundColor: `${ACCENT}0d`, borderColor: `${ACCENT}33` }}
          >
            <h4 className="font-medium text-gray-900 mb-3">
              Prototyping in code
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              I built the interactive prototype with Claude, iterating on real
              states (roles, risk levels, QA verdicts) much faster than with
              static frames.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

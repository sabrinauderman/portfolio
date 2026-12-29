import React from "react";
import { BackLink } from "../navigation/BackLink";

export function TrackingToolHero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-24 pb-16">
      <div className="space-y-6">
        <BackLink />

        <div className="space-y-2">
          <h1 className="text-6xl font-light tracking-tight text-gray-900">
            Tracking Tool
          </h1>
        </div>
        <p className="text-lg text-gray-600 max-w-3xl leading-relaxed">
          An internal platform designed to centralize event tracking management
          at Madbox, streamlining the QA process and reducing manual
          redundancies across Analytics, Game Developers, and QA teams.
        </p>
      </div>
    </section>
  );
}

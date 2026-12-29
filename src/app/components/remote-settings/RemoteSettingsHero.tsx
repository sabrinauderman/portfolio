import React from "react";
import { BackLink } from "../navigation/BackLink";

export function RemoteSettingsHero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-24 pb-16">
      <div className="space-y-6">
        <BackLink />

        <div className="space-y-2">
          <h1 className="text-6xl font-light tracking-tight text-gray-900">
            Remote Settings
          </h1>
        </div>
        <p className="text-lg text-gray-600 max-w-3xl leading-relaxed">
          A redesign of the internal tool Madbox uses to change live game
          configurations without shipping a new build. Fixed rules block a
          broken configuration before it can be saved, and each change gets the
          review its risk requires. Not launched when I left in October 2026.
        </p>
      </div>
    </section>
  );
}

import { BackLink } from "../navigation/BackLink";
import React from "react";

export function CultiveHero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-24 pb-16">
      <div className="space-y-6">
        <BackLink />

        <div className="space-y-2">
          <h1 className="text-6xl font-light tracking-tight text-gray-900">
            Cultive
          </h1>
        </div>
        <p className="text-lg text-gray-600 max-w-3xl leading-relaxed">
          Cultive is an app in which you can check cultural activities located
          in your neighborhood, easily accessed on foot. This way, you learn
          more about the place you live and take care of your own well-being.
        </p>
      </div>
    </section>
  );
}

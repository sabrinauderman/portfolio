import React from "react";

export function RemoteSettingsProjectOverview() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h3 className="text-sm uppercase tracking-wider text-gray-400 mb-3">
              Role
            </h3>
            <p className="text-gray-900">Product Manager & Product Designer</p>
          </div>
          <div>
            <h3 className="text-sm uppercase tracking-wider text-gray-400 mb-3">
              Timeline
            </h3>
            <p className="text-gray-900">Designed and tested</p>
            <p className="text-sm text-gray-500">2026 · not launched</p>
          </div>
          <div>
            <h3 className="text-sm uppercase tracking-wider text-gray-400 mb-3">
              Team
            </h3>
            <p className="text-gray-900">Game Design, Developers, QA</p>
          </div>
          <div>
            <h3 className="text-sm uppercase tracking-wider text-gray-400 mb-3">
              Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                Figma
              </span>
              <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs">
                Claude
              </span>
              <span className="px-3 py-1 bg-gray-200 text-gray-800 rounded-full text-xs">
                Notion
              </span>
              <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
                Slack
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

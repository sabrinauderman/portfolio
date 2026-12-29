import React from "react";
import { Link } from "react-router";
import { RemoteSettingsHero } from "../components/remote-settings/RemoteSettingsHero";
import { RemoteSettingsProjectOverview } from "../components/remote-settings/RemoteSettingsProjectOverview";
import { RemoteSettingsResearch } from "../components/remote-settings/RemoteSettingsResearch";
import { RemoteSettingsDesign } from "../components/remote-settings/RemoteSettingsDesign";
import { CaseAtAGlance } from "../components/case/CaseAtAGlance";
import { SeeDesignButton } from "../components/case/SeeDesignButton";
import { CASE_TABS, useCaseTabs } from "../components/case/useCaseTabs";
import mainScreen from "@/assets/remote-settings/validation-gate.jpg";
import { RemoteSettingsImpact } from "../components/remote-settings/RemoteSettingsImpact";

export function RemoteSettingsProjectPage() {
  const { contentRef, activeSection, openSection } = useCaseTabs();

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link
            to="/"
            className="text-lg font-light tracking-tight text-gray-900"
          >
            Sabrina's portfolio
          </Link>
          <Link
            to="/projects"
            className="text-sm uppercase tracking-wider text-gray-600 hover:text-gray-900 transition-colors"
          >
            Projects
          </Link>
        </div>
      </nav>

      <div className="pt-20">
        <RemoteSettingsHero />
        <CaseAtAGlance
          accent="#5b7fa6"
          accentText="#466689"
          problem="A configuration change went straight to players and could crash a live game."
          role="I started the project, then led product and design."
          result="On the same 30 real issues, the old process caught 4 and the new check catches 26. Tested, not launched."
          image={mainScreen}
          imageAlt="Save blocked by the validation check, with the list of problems"
        />
        <RemoteSettingsProjectOverview />

        {/* Tab Navigation */}
        <nav className="sticky top-[59px] z-40 bg-white border-y border-gray-200 shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <div className="flex gap-8">
              {CASE_TABS.map((section) => (
                <button
                  key={section}
                  onClick={() => openSection(section)}
                  aria-current={activeSection === section ? "true" : undefined}
                  className={`text-sm uppercase tracking-wider transition-colors pb-1 ${
                    activeSection === section
                      ? "text-[#5b7fa6] border-b-2 border-[#5b7fa6]"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Content Sections */}
        <div
          ref={contentRef}
          className="max-w-6xl mx-auto px-6 py-16 scroll-mt-[115px]"
        >
          {activeSection === "discovery" && (
            <>
              <RemoteSettingsResearch />
              <SeeDesignButton onClick={() => openSection("design")} />
            </>
          )}
          {activeSection === "design" && <RemoteSettingsDesign />}
          {activeSection === "impact" && <RemoteSettingsImpact />}
        </div>

        {/* Footer */}
        <footer className="border-t border-gray-100 py-16 mt-24">
          <div className="max-w-6xl mx-auto px-6 space-y-6">
            {/* Back to Top */}
            <div className="text-center">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors inline-flex items-center gap-2"
              >
                <span>↑</span>
                <span>Back to top</span>
              </button>
            </div>

            {/* Copyright */}
            <div className="text-center text-sm text-gray-400">
              <p>© 2026 Sabrina Uderman</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

import React from "react";
import { Link } from "react-router";
import { TestHubHero } from "../components/test-hub/TestHubHero";
import { TestHubProjectOverview } from "../components/test-hub/TestHubProjectOverview";
import { TestHubResearch } from "../components/test-hub/TestHubResearch";
import { TestHubDesign } from "../components/test-hub/TestHubDesign";
import { CaseAtAGlance } from "../components/case/CaseAtAGlance";
import { SeeDesignButton } from "../components/case/SeeDesignButton";
import { CASE_TABS, useCaseTabs } from "../components/case/useCaseTabs";
import mainScreen from "@/assets/test-hub/home.jpg";
import { TestHubImpact } from "../components/test-hub/TestHubImpact";

export function TestHubProjectPage() {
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
        <TestHubHero />
        <CaseAtAGlance
          accent="#3f8f8a"
          accentText="#2f6f6b"
          problem="Test data was spread over 2 to 10 dashboards per test, and people didn’t trust the old one."
          role="PM and sole designer, from discovery to launch."
          result="Live in 4 months, for 8 games. Game Managers no longer needed Analytics to read a test."
          image={mainScreen}
          imageAlt="Test Hub home with the calendar of running tests"
        />
        <TestHubProjectOverview />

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
                      ? "text-[#3f8f8a] border-b-2 border-[#3f8f8a]"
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
              <TestHubResearch />
              <SeeDesignButton onClick={() => openSection("design")} />
            </>
          )}
          {activeSection === "design" && <TestHubDesign />}
          {activeSection === "impact" && <TestHubImpact />}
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

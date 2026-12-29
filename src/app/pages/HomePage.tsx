import React from "react";

import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Link } from "react-router";
import profilePhoto from "@/assets/f91297a2be5d7c5447fd32ef8243483fe0075623.png";
import testHubScreen from "@/assets/test-hub/home.jpg";
import remoteSettingsScreen from "@/assets/remote-settings/validation-gate.jpg";
import trackingToolScreen from "@/assets/13ea1494f77e74c75cc4b6c229fae9de3e2ae247.png";

const selectedWork = [
  {
    id: "test-hub",
    title: "Test Hub",
    result:
      "Game Managers read their own test results without asking Analytics. 8 games, launched in 4 months.",
    color: "#3f8f8a",
    image: testHubScreen,
    alt: "Test Hub home with the calendar of running tests",
  },
  {
    id: "remote-settings",
    title: "Remote Settings",
    result:
      "On 30 real issues, the old process caught 4. The new check catches 26. Tested, not launched.",
    color: "#5b7fa6",
    image: remoteSettingsScreen,
    alt: "Save blocked by the validation check, with the list of problems",
  },
  {
    id: "tracking-tool",
    title: "Tracking Tool",
    result:
      "Event filters are set up automatically, so QA no longer builds each one by hand.",
    color: "#d4834f",
    image: trackingToolScreen,
    alt: "Tracking Tool list of tracking updates",
  },
];

export function HomePage() {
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

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-32 pb-16">
        <div className="space-y-8">
          {/* Availability */}
          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-900 hover:bg-emerald-100 transition-colors"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Open to work · Based in Tel Aviv
          </a>

          {/* Name with Profile Photo */}
          <div className="flex items-center gap-6">
            <h1 className="text-5xl md:text-7xl font-light tracking-tight text-gray-900">
              Sabrina Uderman
            </h1>
            <div className="w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-gray-200 flex-shrink-0">
              <ImageWithFallback
                src={profilePhoto}
                alt="Sabrina Uderman"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-4 max-w-3xl">
            <p className="text-2xl text-gray-600 leading-relaxed">
              I design data-heavy tools and run the product side too. At Madbox
              I was the sole designer, and my internal tools were used across
              studios in several countries, from interns to the CEO.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Open to Product Designer, Product Manager and hybrid roles in Tel
              Aviv.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              to="/projects"
              className="inline-block bg-gray-900 text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-colors text-sm uppercase tracking-wider"
            >
              View Projects →
            </Link>
            <a
              href="#contact"
              className="inline-block border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-full hover:bg-gray-50 transition-colors text-sm uppercase tracking-wider"
            >
              Get in touch
            </a>
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section className="max-w-6xl mx-auto px-6 pb-24" aria-labelledby="selected-work">
        <h2
          id="selected-work"
          className="text-sm uppercase tracking-wider text-gray-500 mb-8"
        >
          Selected work
        </h2>
        <div className="grid md:grid-cols-2 gap-12">
          {selectedWork.map((work, i) => (
            <Link
              key={work.id}
              to={`/projects/${work.id}`}
              className={`group grid gap-6 content-start ${
                i === 0 ? "md:col-span-2 md:grid-cols-[3fr_2fr] md:gap-12 md:items-center" : ""
              }`}
            >
              <div
                className="aspect-[16/10] rounded-2xl overflow-hidden bg-white shadow-lg transition-transform group-hover:scale-[1.02]"
                style={{ borderTop: `4px solid ${work.color}` }}
              >
                <ImageWithFallback
                  src={work.image}
                  alt={work.alt}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="space-y-3">
                <h3 className="text-3xl font-light text-gray-900 group-hover:text-gray-600 transition-colors">
                  {work.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {work.result}
                </p>
                <p className="text-sm text-gray-900 underline decoration-gray-300 underline-offset-4 group-hover:decoration-gray-700 transition-colors">
                  Read the case
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-[1fr_2fr] gap-4 md:gap-16">
          <div>
            <h2 className="text-sm uppercase tracking-wider text-gray-400">
              About
            </h2>
          </div>
          <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
            <p>
              I start with people. I sit down with the ones who have the problem
              and ask them to show me where it hurts. Then I map it end to end
              and design the flows and screens.
            </p>
            <p>
              AI makes me faster. I use Claude to synthesize research and to
              prototype in code, and that's how I built this site and the Test
              Hub demo. What to build, what to cut and when to wait are still my
              calls. In Test Hub, I held the launch for a week because the
              numbers didn't match yet.
            </p>
          </div>
        </div>
      </section>

      {/* Skills & Education */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Skills */}
          <div className="space-y-6">
            <h2 className="text-sm uppercase tracking-wider text-gray-400">
              Skills
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium text-gray-900 mb-2">
                  Design & Prototyping
                </h3>
                <p className="text-gray-600">Figma, Figma Make, Claude Design, interactive prototypes</p>
              </div>
              <div>
                <h3 className="text-base font-medium text-gray-900 mb-2">
                  AI in my process
                </h3>
                <p className="text-gray-600">Research synthesis, AI-assisted prototyping and automation with Claude and Claude Code</p>
              </div>
              <div>
                <h3 className="text-base font-medium text-gray-900 mb-2">
                  Product
                </h3>
                <p className="text-gray-600">Discovery & User Research, User Journeys, Roadmapping, Stakeholder Alignment, A/B Testing</p>
              </div>
              <div>
                <h3 className="text-base font-medium text-gray-900 mb-2">
                  Data & Collaboration
                </h3>
                <p className="text-gray-600">Looker, Notion, Jira, Slack</p>
              </div>
              <div>
                <h3 className="text-base font-medium text-gray-900 mb-2">
                  Methodology
                </h3>
                <p className="text-gray-600">Agile, Enterprise Design Thinking</p>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-6">
            <h2 className="text-sm uppercase tracking-wider text-gray-400">
              Education
            </h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-medium text-gray-900">
                  Master's Degree in UX Design
                </h3>
                <p className="text-gray-600">
                  Barcelona Technology School & Barcelona University
                </p>
                <p className="text-sm text-gray-500">2024-2025</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-medium text-gray-900">
                  Bachelor's in Business Administration
                </h3>
                <p className="text-gray-600">PUC-RIO University</p>
                <p className="text-sm text-gray-500">2020-2023</p>
                <p className="text-sm text-[#b87673]">
                  Academic Merit Certificate (2021.2, 2022.1)
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-medium text-gray-900">
                  Certifications
                </h3>
                <ul className="text-gray-600 space-y-1 text-sm">
                  <li>• IBM Enterprise Design Thinking Practitioner</li>
                  <li>• Swift Programming (Udemy)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Languages & Contact */}
      <section
        id="contact"
        className="max-w-6xl mx-auto px-6 pb-24 scroll-mt-20"
      >
        <div className="grid md:grid-cols-2 gap-16">
          {/* Languages */}
          <div className="space-y-6">
            <h2 className="text-sm uppercase tracking-wider text-gray-400">
              Languages
            </h2>
            <div className="space-y-2 text-lg text-gray-700">
              <p>Advanced English</p>
              <p>Native Portuguese</p>
              <p>Professional Spanish</p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm uppercase tracking-wider text-gray-400 mb-3">
                Nationalities
              </h3>
              <p className="text-gray-600">
                Brazilian • Portuguese • Israeli
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h2 className="text-sm uppercase tracking-wider text-gray-400">
              Contact
            </h2>
            <div className="space-y-3 text-lg text-gray-700">
              <p>Tel Aviv, Israel</p>
              <a
                href="mailto:sabrina.u@hotmail.com"
                className="block hover:text-gray-900 transition-colors"
              >
                sabrina.u@hotmail.com
              </a>
              <a
                href="tel:+972552916171"
                className="block hover:text-gray-900 transition-colors"
              >
                +972 55-291-6171
              </a>
              <a
                href="https://www.linkedin.com/in/sabrina-uderman-979933206"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-gray-900 transition-colors"
              >
                LinkedIn →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-400">
          <p>© 2026 Sabrina Uderman</p>
        </div>
      </footer>
    </div>
  );
}


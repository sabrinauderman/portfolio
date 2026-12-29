import { useEffect, useRef, useState } from "react";

export type CaseTab = "discovery" | "design" | "impact";
export const CASE_TABS: CaseTab[] = ["discovery", "design", "impact"];

const tabFromHash = (): CaseTab | null => {
  const hash = typeof window === "undefined" ? "" : window.location.hash.slice(1);
  return CASE_TABS.find((t) => t === hash) ?? null;
};

/** Active tab of a case, kept in the address (#design, #impact) so a tab can be linked to. */
export function useCaseTabs() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<CaseTab>(() => tabFromHash() ?? "discovery");

  useEffect(() => {
    if (tabFromHash()) contentRef.current?.scrollIntoView({ block: "start" });
    const onHashChange = () => {
      const tab = tabFromHash();
      if (!tab) return;
      setActiveSection(tab);
      contentRef.current?.scrollIntoView({ block: "start" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const openSection = (section: CaseTab) => {
    setActiveSection(section);
    window.history.replaceState(window.history.state, "", `#${section}`);
    contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return { contentRef, activeSection, openSection };
}

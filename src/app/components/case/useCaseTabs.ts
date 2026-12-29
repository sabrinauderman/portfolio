import { useEffect, useRef, useState } from "react";

export type CaseTab = "discovery" | "design" | "impact";
export const CASE_TABS: CaseTab[] = ["discovery", "design", "impact"];

const toHash = (tab: string) => tab.replace(/ /g, "-");

const tabFromHash = <T extends string>(tabs: readonly T[]): T | null => {
  const hash = typeof window === "undefined" ? "" : window.location.hash.slice(1);
  return tabs.find((t) => toHash(t) === hash) ?? null;
};

/** Active tab of a case, kept in the address (#design, #impact) so a tab can be linked to. */
export function useTabs<T extends string>(tabs: readonly T[]) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<T>(() => tabFromHash(tabs) ?? tabs[0]);
  const active = useRef(activeSection);
  active.current = activeSection;

  useEffect(() => {
    if (tabFromHash(tabs)) contentRef.current?.scrollIntoView({ block: "start" });
    const onHashChange = () => {
      const tab = tabFromHash(tabs);
      if (!tab || tab === active.current) return;
      setActiveSection(tab);
      contentRef.current?.scrollIntoView({ block: "start" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [tabs]);

  const openSection = (section: T) => {
    setActiveSection(section);
    window.history.replaceState(window.history.state, "", `#${toHash(section)}`);
    contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return { contentRef, activeSection, openSection };
}

export const useCaseTabs = () => useTabs(CASE_TABS);

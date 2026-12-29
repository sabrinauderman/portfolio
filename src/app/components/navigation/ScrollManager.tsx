import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";
import { forgetScroll, recordVisit, savedScroll, saveScroll, storeScrolls } from "./visits";

const jump = (top: number) => window.scrollTo({ top, behavior: "instant" });

/** Goes back to a position, trying again while images make the page grow. */
function returnTo(top: number) {
  jump(top);
  if (Math.abs(window.scrollY - top) < 2) return () => {};

  const stopOn = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
  const observer = new ResizeObserver(() => {
    jump(top);
    if (Math.abs(window.scrollY - top) < 2) stop();
  });
  const stop = () => {
    observer.disconnect();
    window.clearTimeout(timer);
    stopOn.forEach((name) => window.removeEventListener(name, stop));
  };
  const timer = window.setTimeout(stop, 3000);
  stopOn.forEach((name) => window.addEventListener(name, stop, { passive: true }));
  observer.observe(document.body);
  return stop;
}

/**
 * New pages open at the top. Going back or forward returns to the position the
 * person left. Render it after the page, so its effects run last.
 */
export function ScrollManager() {
  const location = useLocation();
  const action = useNavigationType();
  const previous = useRef<string | null>(null);
  const paused = useRef(false);
  const target = useRef<number | null>(null);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    const onScroll = () => {
      if (!paused.current) saveScroll();
    };
    // The address changes before the page does: don't save the old page's position under it.
    const onPopState = () => {
      paused.current = true;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    // A tap right after scrolling can open a page before the scroll event arrives.
    window.addEventListener("click", onScroll, true);
    window.addEventListener("popstate", onPopState);
    window.addEventListener("pagehide", storeScrolls);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("click", onScroll, true);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("pagehide", storeScrolls);
    };
  }, []);

  useLayoutEffect(() => {
    const first = previous.current === null;
    const samePage = previous.current === location.pathname;
    const plainAnchor = !first && window.history.state?.idx == null;
    previous.current = location.pathname;
    recordVisit(location.pathname);
    paused.current = false;
    target.current = null;

    // The browser is already moving to the anchor.
    if (plainAnchor && samePage) return;

    if (first) {
      const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
      if (!entry || entry.type === "navigate") forgetScroll();
    }
    const saved = action === "POP" ? savedScroll() : undefined;
    if (saved !== undefined) {
      target.current = saved;
      jump(saved);
      return;
    }
    const anchor = location.hash && document.getElementById(location.hash.slice(1));
    if (anchor) anchor.scrollIntoView({ behavior: "instant", block: "start" });
    else if (!first) jump(0);
  }, [location, action]);

  // Runs after the page's own effects, which may scroll to the open tab.
  useEffect(() => {
    if (target.current === null) return;
    return returnTo(target.current);
  }, [location]);

  return null;
}

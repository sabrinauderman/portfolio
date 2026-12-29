// Remembers, for this browser tab, which page each history entry showed and
// where it was scrolled to, so "back" can return people to where they were.

const PATHS = "portfolio:paths";
const SCROLLS = "portfolio:scrolls";

const read = <T,>(key: string): Record<string, T> => {
  try {
    return JSON.parse(sessionStorage.getItem(key) ?? "{}");
  } catch {
    return {};
  }
};

const write = (key: string, value: unknown) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be off. Everything still works until the page is reloaded.
  }
};

const paths = read<string>(PATHS);
const scrolls = read<number>(SCROLLS);
let lastIndex = -1;

export const cleanPath = (path: string) => path.replace(/\/+$/, "") || "/";

const entryKey = () =>
  [window.history.state?.key ?? "first", window.location.pathname, window.location.hash].join("|");

/** Notes the page shown by the current history entry. */
export function recordVisit(pathname: string) {
  let index: number | undefined = window.history.state?.idx;
  if (index == null) {
    // Plain "#contact" links add an entry the router doesn't number.
    index = lastIndex + 1;
    const key = Math.random().toString(36).slice(2, 10);
    window.history.replaceState({ ...window.history.state, idx: index, key }, "");
  }
  lastIndex = index;
  paths[index] = cleanPath(pathname);
  write(PATHS, paths);
}

/** The page one step back, or null when this tab has no earlier page of the site. */
export function previousPath(current: string): string | null {
  const index: number | undefined = window.history.state?.idx;
  if (!index) return null;
  const path = paths[index - 1];
  return path && path !== cleanPath(current) ? path : null;
}

export const saveScroll = () => {
  scrolls[entryKey()] = Math.round(window.scrollY);
};
export const savedScroll = (): number | undefined => scrolls[entryKey()];
export const forgetScroll = () => {
  delete scrolls[entryKey()];
};
export const storeScrolls = () => write(SCROLLS, scrolls);

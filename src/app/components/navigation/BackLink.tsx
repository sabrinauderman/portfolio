import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { previousPath } from "./visits";

const NAMES: Record<string, string> = {
  "/": "home",
  "/projects": "Projects",
  "/projects/game-design": "Games and learning apps",
  "/projects/game-design/tiny-rush": "Tiny Rush",
  "/projects/game-design/counting-land": "Counting Land",
  "/projects/counting-land": "Counting Land",
  "/projects/test-hub": "Test Hub",
  "/projects/remote-settings": "Remote Settings",
  "/projects/tracking-tool": "Tracking Tool",
  "/projects/storytelling": "Strategic Storytelling",
  "/projects/design-system": "Madbox Design System",
  "/projects/cultive": "Cultive",
};

/** Returns to the page the person came from, or to all projects on a direct visit. */
export function BackLink() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [from] = useState(() => previousPath(pathname));
  const name = from ? NAMES[from] : undefined;

  return (
    <Link
      to={name ? from! : "/projects"}
      onClick={(event) => {
        const newTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
        if (!name || newTab) return;
        event.preventDefault();
        navigate(-1);
      }}
      className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
    >
      <span>←</span>
      <span>{name ? `Back to ${name}` : "All projects"}</span>
    </Link>
  );
}

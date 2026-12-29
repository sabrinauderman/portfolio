import React, { useEffect, useRef, useState } from "react";

type Props = {
  /** Natural size of the screen, in px. */
  width: number;
  height: number;
  maxScale?: number;
  children: React.ReactNode;
};

/** Shrinks a fixed-size screen to the space available, so it is never cut on a phone. */
export function ScaledScreen({ width, height, maxScale = 0.7, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(maxScale);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) =>
      setScale(Math.min(maxScale, entry.contentRect.width / width)),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, maxScale]);

  return (
    <div className="p-3 md:p-6">
      <div ref={ref} className="w-full overflow-hidden">
        <div className="relative mx-auto overflow-hidden" style={{ width: width * scale, height: height * scale }}>
          <div
            className="absolute top-0 left-0"
            style={{ width, height, transform: `scale(${scale})`, transformOrigin: "top left" }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

import React from "react";

/** Closes the Discovery tab and leads to the Design tab. */
export function SeeDesignButton({ onClick }: { onClick: () => void }) {
  return (
    <div className="pt-24 text-center">
      <button
        onClick={onClick}
        className="inline-block bg-gray-900 text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-colors text-sm uppercase tracking-wider"
      >
        See the design →
      </button>
    </div>
  );
}

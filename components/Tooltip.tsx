// components/RetroDesktop/Tooltip.tsx
"use client";

import React from "react";
import type { TooltipState } from "../types";

interface TooltipProps {
  tooltip: TooltipState;
}

export default function Tooltip({ tooltip }: TooltipProps) {
  if (!tooltip.visible) return null;

  return (
    <div
      style={{
        ...styles.tooltip,
        left: tooltip.x + 14,
        top: tooltip.y + 14,
      }}
    >
      {tooltip.text}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  tooltip: {
    position: "fixed",
    background: "#ffffc0",
    border: "1px solid #000",
    fontFamily: "var(--retro-font)",
    fontSize: 15,
    padding: "2px 6px",
    pointerEvents: "none",
    zIndex: 500,
    boxShadow: "2px 2px 0 #404040",
  },
};

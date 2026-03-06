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
      className="fixed bg-[#ffffc0] border border-black text-black [font-family:var(--retro-font)] text-[15px] py-0.5 px-1.5 pointer-events-none z-500 shadow-[2px_2px_0_#404040]"
      style={{ left: tooltip.x + 14, top: tooltip.y + 14 }}
    >
      {tooltip.text}
    </div>
  );
}


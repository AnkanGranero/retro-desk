"use client";

import React, { useCallback, useRef, useState } from "react";
import type { Position } from "../types";

interface FolderIconProps {
  id: string;
  name: string;
  x: number;
  y: number;
  scale?: number;
  selected: boolean;
  onSelect: (id: string) => void;
  onDoubleClick: (name: string) => void;
  onDragEnd: (id: string, pos: Position) => void;
  desktopRef: React.RefObject<HTMLDivElement | null>;
  onMouseMove: (x: number, y: number) => void;
  onMouseEnter: (name: string) => void;
  onMouseLeave: () => void;
  dataFolder?: string;
  visible?: boolean;
}

export default function FolderIcon({
  id,
  name,
  x,
  y,
  scale = 1,
  selected,
  onSelect,
  onDoubleClick,
  onDragEnd,
  desktopRef,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  dataFolder,
  visible = true,
}: FolderIconProps) {
  const [bouncing, setBouncing] = useState(false);
  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const draggingRef = useRef(false);
  const offsetRef = useRef<Position>({ x: 0, y: 0 });
  const posRef = useRef<Position>({ x, y });
  const [pos, setPos] = useState<Position>({ x, y });

  const BASE_W = 80;
  const BASE_H = 80;
  const LABEL_FONT = 12;
  const PADDING = 4;
  const GAP = 4;
  const folderW = BASE_W * scale;
  const folderH = BASE_H * scale;
  const fontSize = LABEL_FONT * scale;
  const padding = PADDING * scale;
  const gap = GAP * scale;

  // Keep posRef in sync
  posRef.current = pos;

  // If parent updates x/y (client adjustment), sync internal pos state
  React.useEffect(() => {
    setPos({ x, y });
  }, [x, y]);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      onSelect(id);

      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      offsetRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      draggingRef.current = true;

      // Double-click detection
      if (clickTimerRef.current) {
        clearTimeout(clickTimerRef.current);
        clickTimerRef.current = null;
        draggingRef.current = false;
        onDoubleClick(name);
        setBouncing(true);
        setTimeout(() => setBouncing(false), 350);
        return;
      }

      clickTimerRef.current = setTimeout(() => {
        clickTimerRef.current = null;
      }, 350);

      const handleMouseMove = (ev: MouseEvent) => {
        if (!draggingRef.current || !desktopRef.current) return;
        const dRect = desktopRef.current.getBoundingClientRect();
        const FOLDER_W = folderW;
        const FOLDER_H = folderH;
        const nx = Math.max(
          0,
          Math.min(
            dRect.width - FOLDER_W,
            ev.clientX - offsetRef.current.x - dRect.left,
          ),
        );
        const ny = Math.max(
          0,
          Math.min(
            dRect.height - FOLDER_H,
            ev.clientY - offsetRef.current.y - dRect.top,
          ),
        );
        setPos({ x: nx, y: ny });
        onMouseMove(ev.clientX, ev.clientY);
      };

      const handleMouseUp = () => {
        draggingRef.current = false;
        onDragEnd(id, posRef.current);
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
      };

      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    },
    [id, name, desktopRef, onSelect, onDoubleClick, onDragEnd, onMouseMove],
  );

  return (
    <div
      data-folder={dataFolder}
      onMouseDown={handleMouseDown}
      onMouseEnter={() => onMouseEnter(name)}
      onMouseLeave={onMouseLeave}
      onMouseMove={(e) => onMouseMove(e.clientX, e.clientY)}
      className={`absolute w-20 flex flex-col items-center gap-1 p-1 border border-transparent select-none ${selected ? "bg-[rgba(0,0,128,0.25)] border-dotted border-white" : ""}`}
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        width: `${folderW}px`,
        padding: `${padding}px`,
        gap: `${gap}px`,
        cursor: draggingRef.current ? "grabbing" : "grab",
        animation: bouncing ? "retro-bounce 0.35s ease" : "none",
        transition: draggingRef.current ? "none" : "left 160ms ease, top 160ms ease, opacity 160ms",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? undefined : "none",
      }}
    >
      {/* Folder SVG icon */}
      <FolderSvg scale={scale} />
      <span
        className="[font-family:var(--retro-font)] text-white text-center leading-[1.2] pointer-events-none"
        style={{
          fontSize: `${fontSize}px`,
          textShadow:
            "1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000",
        }}
      >
        {name}
      </span>

      <style>{`
        @keyframes retro-bounce {
          0%   { transform: scale(1); }
          40%  { transform: scale(1.15) rotate(-3deg); }
          70%  { transform: scale(0.95) rotate(2deg); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

function FolderSvg({ scale = 1 }: { scale?: number }) {
  const SVG_W = 52;
  const SVG_H = 42;
  const svgW = SVG_W * scale;
  const svgH = SVG_H * scale;
  return (
    <svg
      width={svgW}
      height={svgH}
      viewBox={`0 0 ${SVG_W} ${SVG_H}`}
      style={{
        filter: "drop-shadow(2px 2px 0 rgba(0,0,0,0.4))",
        display: "block",
      }}
    >
      {/* Tab */}
      <rect
        x={1}
        y={1}
        width={20}
        height={9}
        rx={2}
        ry={2}
        fill="#e8c800"
        stroke="#000"
        strokeWidth="1"
      />
      {/* Body */}
      <rect
        x={1}
        y={7}
        width={50}
        height={34}
        rx={2}
        ry={2}
        fill="url(#folderGrad)"
        stroke="#000"
        strokeWidth="1"
      />
      <defs>
        <linearGradient id="folderGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f5e97a" />
          <stop offset="60%" stopColor="#e8c800" />
          <stop offset="100%" stopColor="#c8a800" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// components/RetroDesktop/Desktop.tsx
"use client";

import React, { useCallback, useRef, useState, useEffect } from "react";
import FolderIcon from "./FolderIcon";
import Tooltip from "./Tooltip";
import type { FolderItem, Position, TooltipState } from "../types";

interface DesktopProps {
  folders: FolderItem[];
  onFolderDoubleClick: (name: string) => void;
}

const INITIAL_FOLDERS: FolderItem[] = [
  { id: "folder-1", name: "My Stuff",    x: 60,  y: 50  },
  { id: "folder-2", name: "Secret Docs", x: 60,  y: 160 },
  { id: "folder-3", name: "Games",       x: 0,   y: 50  }, // x set dynamically below
  { id: "folder-4", name: "Trash?",      x: 0,   y: 160 },
];

export default function Desktop({ onFolderDoubleClick }: Omit<DesktopProps, "folders">) {
  const desktopRef = useRef<HTMLDivElement>(null);

  // Start with deterministic server-friendly positions; compute right-side
  // folder positions on the client after mount to avoid hydration mismatch.
  const [folders, setFolders] = useState<FolderItem[]>(() => INITIAL_FOLDERS);

  useEffect(() => {
    const arrange = () => {
      if (!desktopRef.current) return;
      setArranged(false);
      const dRect = desktopRef.current.getBoundingClientRect();
      const width = dRect.width;

      const SCALE = 2;
      const BASE_W = 80;
      const BASE_H = 80;
      const folderW = BASE_W * SCALE;
      const folderH = BASE_H * SCALE;
      const gap = 20;
      const marginLeft = 20;
      const marginTop = 50;
      const labelHeight = 28;

      const cols = Math.max(1, Math.floor((width - marginLeft * 2) / (folderW + gap)));

      setFolders((prev) =>
        prev.map((f, i) => {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const x = marginLeft + col * (folderW + gap);
          const y = marginTop + row * (folderH + gap + labelHeight);
          return { ...f, x, y };
        }),
      );
      setArranged(true);
    };

    arrange();
    window.addEventListener("resize", arrange);
    return () => window.removeEventListener("resize", arrange);
  }, []);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [arranged, setArranged] = useState(false);
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    text: "",
    x: 0,
    y: 0,
  });

  const handleSelect = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const handleDragEnd = useCallback((id: string, pos: Position) => {
    setFolders((prev) =>
      prev.map((f) => (f.id === id ? { ...f, x: pos.x, y: pos.y } : f))
    );
  }, []);

  const handleMouseMove = useCallback((x: number, y: number) => {
    setTooltip((t) => ({ ...t, x, y }));
  }, []);

  const handleMouseEnter = useCallback((name: string) => {
    setTooltip((t) => ({ ...t, visible: true, text: name }));
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTooltip((t) => ({ ...t, visible: false }));
  }, []);

  const handleDesktopClick = useCallback(
    (e: React.MouseEvent) => {
      if ((e.target as HTMLElement).closest("[data-folder]") === null) {
        setSelectedId(null);
      }
    },
    []
  );

  return (
    <>
      <div
        ref={desktopRef}
        onMouseDown={handleDesktopClick}
        style={styles.desktop}
      >
        <span style={styles.label}>RetroDesk 1.0</span>

        {folders.map((folder) => (
          <FolderIcon
            key={folder.id}
            {...folder}
            dataFolder="true"
            visible={arranged}
            scale={2}
            selected={selectedId === folder.id}
            onSelect={handleSelect}
            onDoubleClick={onFolderDoubleClick}
            onDragEnd={handleDragEnd}
            desktopRef={desktopRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        ))}
      </div>

      <Tooltip tooltip={tooltip} />

      {/* CRT scanline overlay */}
      <div style={styles.scanlines} aria-hidden />
    </>
  );
}

const styles: Record<string, React.CSSProperties> = {
  desktop: {
    position: "absolute",
    top: "var(--retro-menubar-h)",
    left: 0,
    right: 0,
    bottom: "var(--retro-taskbar-h)",
    background: "var(--retro-teal)",
    backgroundImage: `repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(0,0,0,0.04) 2px,
      rgba(0,0,0,0.04) 4px
    )`,
    overflow: "hidden",
  },
  label: {
    position: "absolute",
    top: 30,
    left: "50%",
    transform: "translateX(-50%)",
    fontFamily: "var(--retro-font)",
    fontSize: 13,
    color: "rgba(255,255,255,0.35)",
    letterSpacing: 3,
    pointerEvents: "none",
    textTransform: "uppercase",
    whiteSpace: "nowrap",
  },
  scanlines: {
    position: "fixed",
    inset: 0,
    background: `repeating-linear-gradient(
      to bottom,
      rgba(0,0,0,0) 0px,
      rgba(0,0,0,0) 1px,
      rgba(0,0,0,0.08) 1px,
      rgba(0,0,0,0.08) 2px
    )`,
    pointerEvents: "none",
    zIndex: 9999,
  },
};

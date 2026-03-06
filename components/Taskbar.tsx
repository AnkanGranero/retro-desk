// components/RetroDesktop/Taskbar.tsx
"use client";

import React, { useEffect, useState } from "react";

interface TaskbarProps {
  onStartClick?: () => void;
}

export default function Taskbar({ onStartClick }: TaskbarProps) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, "0");
      const m = String(now.getMinutes()).padStart(2, "0");
      setTime(`${h}:${m}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="fixed inset-x-0 bottom-0 flex items-center px-1.5 gap-2 select-none z-100 bg-(--retro-light-gray)"
      style={{
        height: "var(--retro-taskbar-h)",
        borderTop: "2px solid var(--retro-white)",
        boxShadow: "0 -1px 0 var(--retro-dark-gray)",
      }}
    >
      <StartButton onClick={onStartClick} />

      <div className="w-0.5 h-6.5" style={{ borderLeft: "1px solid var(--retro-mid-gray)", borderRight: "1px solid var(--retro-white)" }} />

      <div
        className="ml-auto bg-(--retro-light-gray) py-0.75 px-2.5 font-(--retro-font) text-[18px] tracking-[1px] text-center min-w-18"
        style={{
          border: "2px solid",
          borderColor: "var(--retro-dark-gray) var(--retro-white) var(--retro-white) var(--retro-dark-gray)",
        }}
      >
        {time}
      </div>
    </div>
  );
}

function StartButton({ onClick }: { onClick?: () => void }) {
  const [active, setActive] = React.useState(false);

  return (
    <button
      onClick={onClick}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      onMouseLeave={() => setActive(false)}
      className="flex items-center gap-1.25 bg-(--retro-light-gray) border-2 py-0.75 px-2.5 font-(--retro-font) text-[18px] cursor-pointer tracking-[1px]"
      style={{
        borderColor: active
          ? "var(--retro-dark-gray) var(--retro-white) var(--retro-white) var(--retro-dark-gray)"
          : "var(--retro-white) var(--retro-dark-gray) var(--retro-dark-gray) var(--retro-white)",
      }}
    >
      <div className="grid grid-cols-2 gap-px w-4 h-4">
        <span className="block w-full h-full" style={{ background: "#f00" }} />
        <span className="block w-full h-full" style={{ background: "#0a0" }} />
        <span className="block w-full h-full" style={{ background: "#00c" }} />
        <span className="block w-full h-full" style={{ background: "#fa0" }} />
      </div>
      Start
    </button>
  );
}


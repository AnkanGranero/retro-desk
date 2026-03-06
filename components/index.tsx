// components/RetroDesktop/index.tsx
"use client";

import Desktop from "./Desktop";

export default function RetroDesktop() {

  const handleFolderDoubleClick = () => {
    console.log("click click");
  }

  return (
    <div
      className="w-screen h-screen overflow-hidden relative cursor-default"
    >
      <Desktop onFolderDoubleClick={handleFolderDoubleClick} />
    </div>
  );
}

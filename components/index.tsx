// components/RetroDesktop/index.tsx
"use client";

import Desktop from "./Desktop";
import Taskbar from "./Taskbar";


export default function RetroDesktop() {

  const handleFolderDoubleClick = () => {
    console.log("click click");
  }
  const handleOnStartClick = () => {
    console.log("clicked on start menu");
    
  }

  return (
    <div
      className="w-screen h-screen overflow-hidden relative cursor-default"
    >
      <Desktop onFolderDoubleClick={handleFolderDoubleClick} />
      <Taskbar onStartClick={handleOnStartClick}></Taskbar>
    </div>
  );
}

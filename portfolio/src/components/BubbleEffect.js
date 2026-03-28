import React, { useEffect, useRef } from "react";
import { Player } from "@lordicon/react/dist/player.js";
import { useWindowWidth } from "../hooks/useWindowWidth";

import "../styles/BubbleEffect.css";

const ICON_SIZES = {
  large: 56,
  medium: 48,
  small: 36,
};

function BubbleEffect({ isActive, setActiveSection, label, icon }) {
  const playerRef = useRef(null);
  const windowWidth = useWindowWidth();
  const iconSize =
    windowWidth >= 1200 ? ICON_SIZES.large
    : windowWidth >= 768 ? ICON_SIZES.medium
    : ICON_SIZES.small;

  // Play animation whenever active state changes
  useEffect(() => {
    if (isActive && playerRef.current) {
      playerRef.current.playFromBeginning();
    }
  }, [isActive]);

  return (
    <div
      className="flex flex-col items-center justify-around relative cursor-pointer"
      onClick={() => setActiveSection(label)}
    >
      <label className="flex items-center justify-center relative wrapper bubb">
        <input
          type="checkbox"
          name="dummy"
          value="on"
          className={`bubble ${isActive ? "active-section" : ""}`}
          readOnly
        />

        <div
          className={`absolute top-20 z-10 max-w-fit h-auto p-1 rounded-lg shadow-md flex items-center justify-around transition-colors duration-200 ${isActive ? "text-green-700" : ""
            }`}
        />

        <div className="lord-icon flex absolute 3xl:top-1 3xl:left-1 4xl:top-1 4xl:left-1">
          <Player
            ref={playerRef}
            icon={icon}
            size={iconSize}
            onComplete={() => playerRef.current?.playFromBeginning()}
          />
        </div>
      </label>
    </div>
  );
}

export default React.memo(BubbleEffect);

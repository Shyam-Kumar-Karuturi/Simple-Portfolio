import { useRef } from "react";
import Intro3DSection from "./Intro3DModels";
import { Player } from "@lordicon/react/dist/player.js";
import Scroll from "../assets/animations/Scroll.json";
import { useWindowWidth } from "../hooks/useWindowWidth";

const ICON_SIZES = {
  large: 132,
  medium: 108,
  small: 84,
};

const About = () => {
  const playerRef = useRef(null);
  const windowWidth = useWindowWidth();
  const iconSize =
    windowWidth >= 1200 ? ICON_SIZES.large
    : windowWidth >= 768 ? ICON_SIZES.medium
    : ICON_SIZES.small;

  const txt = `
A Full-Stack Developer 💻 passionate about creating intuitive front-end interfaces with React/Angular ⚛️ and building secure, scalable backends with Django/FastAPI 🛠️. 
I turn complex challenges into elegant solutions ✨ and constantly explore new technologies 🚀 to deliver efficient, user-friendly applications 🎯.
  `;

  return (
    <div className="h-full w-full p-4 flex flex-col lg:flex-row justify-center items-center">
      {/* 🔹 Top Section (on mobile/tablet), Left on desktop */}
      <div className="h-1/2 lg:w-1/2 text-left">
        <div className="flex text-3xl md:text-4xl lg:text-6xl font-black text-amber-300">
          <div className="flex flex-col lg:flex-col items-start lg:items-start gap-2 pb-4">
            <span>Hola! I'm 👋🏻</span>
            <span className="text-orange-500 flex items-center gap-2">
              Shyam Kumar Karuturi
            </span>
          </div>
          <div style={{ width: "20%" }} className="flex flex-start lg:flex-end">
            <Player
              ref={playerRef}
              icon={Scroll}
              size={iconSize}
              onComplete={() => playerRef.current?.playFromBeginning()}
            />
          </div>
        </div>
        <p className="text-blue-300 text-base md:text-lg lg:text-2xl font-semibold leading-relaxed">
          {txt}
        </p>
      </div>

      {/* 🔹 Bottom Section (on mobile/tablet), Right on desktop */}
      <div className="h-1/2 lg:h-full w-full lg:w-1/2 h-[300px] h-[50vh] bg-transparent">
        <Intro3DSection />
      </div>
    </div>
  );
};

export default About;

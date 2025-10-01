// import "../styles/GlitchEffect.css";
import { useEffect, useRef, useState, useCallback } from "react";
import Intro3DSection from "./Intro3DModels";
import { Player } from "@lordicon/react/dist/player.js";
import Scroll from "../assets/Scroll.json"

const ICON_SIZES = {
  large: 132,
  medium: 108,
  small: 84,
};

const About = () => {
  const playerRef = useRef(null);

  const [iconSize, setIconSize] = useState(ICON_SIZES.small);

    // Update icon size based on screen width
    const updateSize = useCallback(() => {
      const width = window.innerWidth;
      if (width >= 1200) {
        setIconSize(ICON_SIZES.large);
      } else if (width >= 768) {
        setIconSize(ICON_SIZES.medium);
      } else {
        setIconSize(ICON_SIZES.small);
      }
    }, []);

    useEffect(() => {
      updateSize();
      window.addEventListener("resize", updateSize);
      return () => window.removeEventListener("resize", updateSize);
    }, [updateSize]);

  const txt = `A passionate and skilled full-stack web developer with a strong background in creating dynamic and user-friendly applications. 
    With a blend of technical expertise and creative problem-solving,
    I strive to build innovative digital solutions to provide an exceptional user experience.`;

  return (
    <div className="h-full w-full p-4 flex flex-col lg:flex-row justify-center items-center">
      {/* 🔹 Top Section (on mobile/tablet), Left on desktop */}
      <div className="h-1/2 lg:w-1/2 text-left">
        <div className="flex text-3xl md:text-4xl lg:text-6xl font-black text-amber-300">
          <div className="flex flex-col lg:flex-col items-start lg:items-start gap-2">
            <span>
              Hola! I'm 👋🏻
              </span>
            <span className="text-orange-500 flex items-center gap-2">
              Shyam Kumar Karuturi 
              {/* <a
                href="https://www.linkedin.com/in/shyam-kumar-karuturi"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={linkedInIcon} alt="LinkedIn" className="w-8 h-8" />
              </a> */}
            </span>
          </div>
          <div style={{width:"20%"}} className="flex flex-start lg:flex-end">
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

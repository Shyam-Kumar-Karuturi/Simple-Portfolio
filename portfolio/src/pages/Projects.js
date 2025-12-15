import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

import ProjectCard from "../components/ui/ProjectCard";

import backwardArrow from "../assets/icons/ui/backwardArrow.svg";
import forwardArrow from "../assets/icons/ui/forwardArrow.svg";

import projectsData from "../constants/Projects";

const Projects = () => {
  const fadeInParams = {
    direction: "right",
    type: "spring",
    delay: 0,
    duration: 0.75,
  };

  // Determine number of visible cards based on window width
  const getCardsToShow = useCallback(() => {
    const width = window.innerWidth;
    if (width >= 1024) return 4;
    if (width >= 768) return 3;
    return 1;
  }, []);

  const [cardsToShow, setCardsToShow] = useState(getCardsToShow());
  const [visibleProjects, setVisibleProjects] = useState(
    Array.from({ length: getCardsToShow() }, (_, i) => i)
  );

  useEffect(() => {
    const handleResize = () => {
      const newCardsToShow = getCardsToShow();
      setCardsToShow(newCardsToShow);
      setVisibleProjects((prev) =>
        Array.from({ length: newCardsToShow }, (_, i) => i)
      );
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [getCardsToShow]);

  const fadeIn = useMemo(
    () =>
      ({ direction, type, delay, duration }) => ({
        hidden: {
          x: direction === "left" ? 100 : direction === "right" ? -100 : 0,
          y: direction === "up" ? 100 : direction === "down" ? -100 : 0,
          opacity: 0,
        },
        show: {
          x: 0,
          y: 0,
          opacity: 1,
          transition: { type, delay, duration, ease: "easeOut" },
        },
      }),
    []
  );

  const cardWidth = "90%";
  const cardHeight = "calc(100% - 40px)";

  if (!projectsData || projectsData.length === 0) return null;

  return (
    <>
      <header className="relative">
        <h1 className="text-5xl md:text-6xl !text-[40px] md:!text-[60px]">Projects :</h1>
      </header>

      <div className="w-full flex flex-col h-[calc(90vh-64px)]">
        <div className="h-full flex flex-wrap justify-center items-center">
          <div className="relative flex flex-row h-full w-full justify-between">
            {/* Previous Arrow */}
            <button disabled={visibleProjects[0] === 0}>
              <img
                src={backwardArrow}
                alt="previous"
                className={`max-w-12 ${visibleProjects[0] === 0 ? "opacity-40" : ""
                  }`}
                onClick={() =>
                  setVisibleProjects(visibleProjects.map((i) => i - 1))
                }
              />
            </button>

            {/* Project Cards */}
            <div className="flex overflow-visible w-full justify-center">
              {projectsData.map((project, index) =>
                visibleProjects.includes(index) ? (
                  <Tilt
                    key={index}
                    className="h-full"
                    style={{ width: `calc(${100 / cardsToShow}%)` }}
                    options={{ max: 45, scale: 1, speed: 450 }}
                  >
                    <motion.div
                      variants={fadeIn(fadeInParams)}
                      className="h-full green-pink-gradient rounded-[20px] shadow-card overflow-visible proj-card"
                    >
                      <div className="bg-tertiary rounded-[20px] flex flex-col justify-evenly items-center h-full">
                        <ProjectCard
                          style={{ width: cardWidth, height: cardHeight }}
                          title={project.title}
                          technologies={project.technologies}
                          description={project.description}
                          image={project.image}
                          link={project.link}
                          gitLink={project.gitLink}
                        />
                      </div>
                    </motion.div>
                  </Tilt>
                ) : null
              )}
            </div>

            {/* Next Arrow */}
            <button
              disabled={
                visibleProjects[visibleProjects.length - 1] ===
                projectsData.length - 1
              }
            >
              <img
                src={forwardArrow}
                alt="next"
                className={`max-w-12 ${visibleProjects[visibleProjects.length - 1] ===
                  projectsData.length - 1
                  ? "opacity-40"
                  : ""
                  }`}
                onClick={() =>
                  setVisibleProjects(visibleProjects.map((i) => i + 1))
                }
              />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Projects;

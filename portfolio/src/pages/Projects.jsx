import { useState, useEffect } from "react";
import Tilt from "react-parallax-tilt";

import ProjectCard from "../components/ui/ProjectCard";

import backwardArrow from "../assets/icons/ui/backwardArrow.svg";
import forwardArrow from "../assets/icons/ui/forwardArrow.svg";

import projectsData from "../constants/Projects";

// Number of cards visible at once for the current window width
const getCardsToShow = () => {
  const width = window.innerWidth;
  if (width >= 1024) return 4;
  if (width >= 768) return 3;
  return 1;
};

const cardStyle = { width: "90%", height: "calc(100% - 40px)" };

const Projects = () => {
  const [cardsToShow, setCardsToShow] = useState(getCardsToShow);
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setCardsToShow(getCardsToShow());
      setStartIndex(0);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!projectsData || projectsData.length === 0) return null;

  const lastStart = Math.max(0, projectsData.length - cardsToShow);
  const atStart = startIndex === 0;
  const atEnd = startIndex >= lastStart;
  const visibleProjects = projectsData.slice(startIndex, startIndex + cardsToShow);

  return (
    <>
      <header className="relative">
        <h1 className="text-5xl md:text-6xl !text-[40px] md:!text-[60px]">Projects :</h1>
      </header>

      <div className="w-full flex flex-col h-[calc(90vh-64px)]">
        <div className="h-full flex flex-wrap justify-center items-center">
          <div className="relative flex flex-row h-full w-full justify-between">
            {/* Previous Arrow */}
            <button
              type="button"
              aria-label="Previous projects"
              disabled={atStart}
              onClick={() => setStartIndex((i) => Math.max(0, i - 1))}
            >
              <img
                src={backwardArrow}
                alt=""
                className={`max-w-12 ${atStart ? "opacity-40" : ""}`}
              />
            </button>

            {/* Project Cards */}
            <div className="flex overflow-visible w-full justify-center">
              {visibleProjects.map((project) => (
                <Tilt
                  key={project.title}
                  className="h-full"
                  style={{ width: `${100 / cardsToShow}%` }}
                >
                  <div className="h-full rounded-[20px] overflow-visible proj-card">
                    <div className="rounded-[20px] flex flex-col justify-evenly items-center h-full">
                      <ProjectCard
                        style={cardStyle}
                        title={project.title}
                        technologies={project.technologies}
                        description={project.description}
                        image={project.image}
                        link={project.link}
                        gitLink={project.gitLink}
                      />
                    </div>
                  </div>
                </Tilt>
              ))}
            </div>

            {/* Next Arrow */}
            <button
              type="button"
              aria-label="Next projects"
              disabled={atEnd}
              onClick={() => setStartIndex((i) => Math.min(lastStart, i + 1))}
            >
              <img
                src={forwardArrow}
                alt=""
                className={`max-w-12 ${atEnd ? "opacity-40" : ""}`}
              />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Projects;

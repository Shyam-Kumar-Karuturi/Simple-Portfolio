import React from "react";
import experienceData from "../exports/Experience";
import "../styles/ExperienceTimeline.scss";

function WorkExperience() {
  return (
    <>
      <header className="relative">
        <h1>Work Experience :</h1>
      </header>

      <div className="h-screen w-full flex flex-col">
        <div id="timeline" className="flex-1 p-4">
          <ul className="line h-4/5 space-y-6 md:space-y-8">
            {experienceData.map((experience, index) => (
              <li
                key={index}
                className="flex flex-col md:flex-row md:space-x-4 items-start md:items-center"
              >
                <div className="cont bg-transparent p-4 rounded-lg shadow-md w-full md:w-1/2">
                  <h3 className="text-lg font-semibold">{experience.date}</h3>
                  <p className="flex flex-wrap mt-2 text-gray-700">
                    {experience.description}
                  </p>
                  <div className="mt-2 text-sm text-gray-500">
                    <time className="flex flex-wrap">{experience.role}</time>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default WorkExperience;

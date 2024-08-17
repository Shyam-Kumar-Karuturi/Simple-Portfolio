import React from "react";
import "../styles/ExperienceTimeline.scss";

const workExperienceData = [
  {
    date: "Jan 2022 - Aug 2022",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus sit amet nulla blandit, sodales odio quis, semper nisi.",
    role: "Programmer Analyst Trainee - Intern",
  },
  {
    date: "Sep 2022 - Dec 2022",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus sit amet nulla blandit, sodales odio quis, semper nisi.",
    role: "Software Developer - Intern",
  },
  {
    date: "Jan 2023 - Present",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus sit amet nulla blandit, sodales odio quis, semper nisi.",
    role: "Software Developer",
  },
];

function WorkExperience() {
  return (
    <>
      <header className="relative">
        <h1>Work Experience :</h1>
      </header>

      <div className="h-screen w-full flex flex-col">
        <div id="timeline" className="flex-1 p-4">
          <ul className="line h-4/5 space-y-6 md:space-y-8">
            {workExperienceData.map((experience, index) => (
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

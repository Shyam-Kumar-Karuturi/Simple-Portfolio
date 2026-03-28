import React from "react";
import gitIcon from "../../assets/git.svg";
import connectIcon from "../../assets/icons/ui/link.svg";

const CORPORATE_PROJECT = "Corporate project";

function ProjectCard({
  style,
  title,
  technologies = [],
  description,
  image,
  link,
  gitLink,
}) {
  const isCorporate = technologies.some((t) => t.name === CORPORATE_PROJECT);

  return (
    <div
      className="flex flex-1 m-4 h-full bg-gradient-to-l from-sky-500 to-indigo-500 rounded-2xl 
                 p-[2px] transition-transform duration-300 ease-out hover:scale-[1.04] hover:shadow-2xl"
      style={style}
    >
      <div
        className="flex flex-col w-full h-full bg-black transition-all rounded-3xl p-4 cursor-pointer
                   shadow-lg shadow-sky-700 
                   hover:shadow-xl hover:shadow-sky-400"
      >
        {/* Project Image */}
        <div className="relative group">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="rounded-2xl h-40 w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />

          {/* Action Buttons */}
          {!isCorporate && (gitLink || link) && (
            <div
              className="flex absolute border border-zinc-800 top-2 right-2 items-center justify-center 
                         bg-white p-1 rounded-lg opacity-60 hover:opacity-100 
                         transition-opacity duration-300 shadow-md shadow-gray-400"
            >
              {gitLink && (
                <a
                  href={gitLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-transform duration-300 hover:scale-110"
                >
                  <img
                    src={gitIcon}
                    alt="GitHub"
                    className="h-8 w-8 rounded-3xl"
                  />
                </a>
              )}

              {gitLink && link && (
                <div className="h-8 w-px bg-gray-300 mx-1"></div>
              )}

              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-transform duration-300 hover:scale-110"
                >
                  <img
                    src={connectIcon}
                    alt="Live Preview"
                    className="h-8 w-8 rounded-xl"
                  />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Project Title */}
        <h3 className="text-xs md:text-sm font-bold text-sky-300 mt-2 
                       group-hover:text-sky-400 transition-colors duration-300">
          {title}
        </h3>

        {/* Technology Badges */}
        {technologies.length > 0 && (
          <div className="mt-1 text-[10px] font-medium uppercase text-purple-800 space-x-2 space-y-2">
            {technologies.map((tech) => (
              <div
                key={tech.name}
                className={`inline-flex items-center rounded-md bg-red-50 px-2 py-1 text-[10px] 
                            font-medium text-red-700 ring-1 ring-inset ring-red-600/10 ${tech.style}`}
              >
                {tech.name}
              </div>
            ))}
          </div>
        )}

        {/* Project Description */}
        <div
          className="flex-grow overflow-y-auto mt-2 text-black bg-violet-400 rounded-xl no-scrollify p-2 
                     transition-colors duration-300 hover:bg-violet-300 text-sm"
        >
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}

export default React.memo(ProjectCard);

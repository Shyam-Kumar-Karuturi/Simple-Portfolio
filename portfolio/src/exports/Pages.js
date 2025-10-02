import React from "react";

// Lazy load pages
const About = React.lazy(() => import("../pages/About"));
const Skills = React.lazy(() => import("../pages/Skills"));
const Projects = React.lazy(() => import("../pages/Projects"));
const WorkExperience = React.lazy(() => import("../pages/WorkExperience"));
const Contact = React.lazy(() => import("../pages/Contact"));
const GalaxyAnimation = React.lazy(() => import("../pages/GalaxyAnimation"));

// Wrap with React.memo for performance
const MemoAbout = React.memo(About);
const MemoSkills = React.memo(Skills);
const MemoProjects = React.memo(Projects);
const MemoWorkExperience = React.memo(WorkExperience);
const MemoContact = React.memo(Contact);
const MemoGalaxyAnimation = React.memo(GalaxyAnimation);

const Pages = {
  About: MemoAbout,
  Skills: MemoSkills,
  Projects: MemoProjects,
  WorkExperience: MemoWorkExperience,
  Contact: MemoContact,
  GalaxyAnimation: MemoGalaxyAnimation,
};

export default Pages;

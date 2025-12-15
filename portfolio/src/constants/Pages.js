import { lazy } from "react";

// Lazy load all page components for code splitting
const About = lazy(() => import("../pages/About"));
const Skills = lazy(() => import("../pages/Skills"));
const Projects = lazy(() => import("../pages/Projects"));
const WorkExperience = lazy(() => import("../pages/WorkExperience"));
const Contact = lazy(() => import("../pages/Contact"));
const GalaxyAnimation = lazy(() => import("../pages/GalaxyAnimation"));

const Pages = {
  About,
  Skills,
  Projects,
  WorkExperience,
  Contact,
  GalaxyAnimation,
};

export default Pages;

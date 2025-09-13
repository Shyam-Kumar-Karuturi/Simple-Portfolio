// import NavigationIcons from "./exports/NavigationIcons";
// import Pages from "./Pages"

import NavigationIcons from "./NavigationIcons";
import Pages from "./Pages";

const panelSections = [
  { name: "about", component: Pages.About, zIndex: "z-1", panelSection: "About", icon: NavigationIcons.Avatar },
  { name: "skills", component: Pages.Skills, zIndex: "z-2", panelSection: "Skills", icon: NavigationIcons.Star },
  { name: "projects", component: Pages.Projects, zIndex: "z-3", panelSection: "Projects", icon: NavigationIcons.CmdPrompt },
  { name: "experience", component: Pages.WorkExperience, zIndex: "z-4", panelSection: "Experience", icon: NavigationIcons.Clock },
  { name: "contact", component: Pages.Contact, zIndex: "z-5", panelSection: "Contact", icon: NavigationIcons.Conversation },
];

export default panelSections;
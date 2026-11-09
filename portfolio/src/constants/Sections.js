import NavigationIcons from "./NavigationIcons";
import Pages from "./Pages";

const panelSections = [
  { name: "about", component: Pages.About, panelSection: "About", icon: NavigationIcons.Avatar },
  { name: "skills", component: Pages.Skills, panelSection: "Skills", icon: NavigationIcons.Star },
  { name: "projects", component: Pages.Projects, panelSection: "Projects", icon: NavigationIcons.CmdPrompt },
  { name: "experience", component: Pages.WorkExperience, panelSection: "Experience", icon: NavigationIcons.Clock },
  { name: "contact", component: Pages.Contact, panelSection: "Contact", icon: NavigationIcons.Conversation },
];

export default panelSections;
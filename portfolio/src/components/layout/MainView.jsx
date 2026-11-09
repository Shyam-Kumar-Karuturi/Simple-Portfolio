import { useEffect, useState } from "react";
import $ from "jquery";
import "jquery-scrollify";

import Section from "./Section";
import SectionsData from "../../constants/Sections";
import BubbleEffect from "../BubbleEffect";

// The full page: side navigation + snap-scrolling sections.
// Loaded lazily so the loading screen can appear before three.js & co. are downloaded.
function MainView() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const $navigateItems = $(".js--navigate-items");

    $navigateItems.on("click", ".js--navigate-link", (ev) => {
      ev.preventDefault();
      // Get the path from href (e.g., "/about" -> "about")
      const path = $(ev.currentTarget).attr("href").replace("/", "");
      $.scrollify.move("#" + path);
    });

    $.scrollify({
      section: ".js--scrollify",
      sectionName: "section-name", // allows named navigation
      updateHash: false, // URL is updated manually below (no hash)
      standardScrollElements: ".no-scrollify",
      overflowScroll: true,
      before(index, sections) {
        const ref = sections[index].data("section-name");
        setActiveSection(ref);

        // Update URL without hash using History API
        const newPath = ref === "about" ? "/" : `/${ref}`;
        window.history.replaceState(null, "", newPath);
      },
      afterRender() {
        $("body").css("overflow-x", "hidden");

        // Deep linking on initial load (e.g. /projects)
        const initialPath = window.location.pathname.replace(/^\/|\/$/g, "");
        if (initialPath) {
          // Small delay to ensure the DOM is ready for scrollify movement
          setTimeout(() => {
            $.scrollify.move("#" + initialPath);
          }, 500);
        }
      },
    });

    return () => {
      $navigateItems.off("click", ".js--navigate-link");
      $.scrollify.destroy();
    };
  }, []);

  return (
    <div className="app-container">
      <nav className="section-navigate js--navigate">
        <ul className="flex flex-col items-center section-navigate__items js--navigate-items">
          {SectionsData.map((section) => {
            const isActive = activeSection === section.name;
            return (
              <li key={section.name} className="section-navigate__item">
                <a
                  href={`/${section.name}`}
                  aria-label={section.panelSection}
                  className={`section-navigate__link js--navigate-link ${isActive ? "is--active" : ""}`}
                >
                  {isActive && <BubbleEffect isActive icon={section.icon} />}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <div>
        {SectionsData.map((section) => (
          <Section
            key={section.name}
            section={section}
            isActive={activeSection === section.name}
          />
        ))}
      </div>
    </div>
  );
}

export default MainView;

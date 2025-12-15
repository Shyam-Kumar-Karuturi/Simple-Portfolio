import React, { useEffect, useState, useCallback } from "react";
import $ from "jquery";
import "jquery-scrollify";

import Section from "./components/layout/Section";
import SectionsData from "./constants/Sections";
import BubbleEffect from "./components/BubbleEffect";
import "./App.css";
import { useLoader } from "./contexts/LoaderContext";
import { Atom } from "react-loading-indicators";
import Preloader from "./components/layout/PreLoader";

function App() {
  const [activeSection, setActiveSection] = useState("about");
  const { isLoaded } = useLoader(); // centralized loader state

  const initializeScrollify = useCallback(() => {
    const elements = {
      navigateItems: $(".js--navigate-items"),
    };

    elements.navigateItems.on("click", ".js--navigate-link", (ev) => {
      ev.preventDefault();
      const $this = $(ev.currentTarget);
      // Get the path from href (e.g., "/about" -> "about")
      const path = $this.attr("href").replace("/", "");
      const sectionId = "#" + path;
      $.scrollify.move(sectionId);
    });

    $.scrollify({
      section: ".js--scrollify",
      sectionName: "section-name", // Restore to allow named navigation
      updateHash: false,   // Disable automatic hash updates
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

        // Handle initial load deep linking
        // Remove leading/trailing slashes
        const initialPath = window.location.pathname.replace(/^\/|\/$/g, "");
        if (initialPath && initialPath !== "") {
          // Add small delay to ensure DOM is ready for scrollify movement
          setTimeout(() => {
            $.scrollify.move("#" + initialPath);
          }, 500);
        }
      },
    });

    return () => {
      $.scrollify.destroy();
    };
  }, []);

  useEffect(() => {
    if (isLoaded) {
      return initializeScrollify();
    }
  }, [isLoaded, initializeScrollify]);

  // Show loader until 3D models are fully loaded
  if (!isLoaded) {
    return (
      <>
        {/* Preload 3D assets */}
        <Preloader />
        <div className="flex items-center justify-center h-screen bg-black">
          <Atom
            color={["#b53939", "#7739b5", "#2e55d7ff", "#bba122ff"]} // loader colors
            size="large"
            text="Loading..."
            textColor="#ffffff"
          />
        </div>
      </>
    );
  }

  return (
    <>
      <div className="app-container">
        <nav className="section-navigate js--navigate">
          <ul className="flex flex-col items-center section-navigate__items js--navigate-items">
            {SectionsData.map((section, index) => (
              <li key={index} className="section-navigate__item">
                <a
                  href={`/${section.panelSection.toLowerCase()}`}
                  className={`section-navigate__link js--navigate-link ${activeSection === section.panelSection.toLowerCase()
                    ? "is--active"
                    : ""
                    }`}
                >
                  {activeSection === section.panelSection.toLowerCase() && (
                    <BubbleEffect
                      isActive
                      setActiveSection={setActiveSection}
                      label={section.panelSection}
                      icon={section.icon}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          {SectionsData.map((section) => (
            <Section key={section.name} section={section} />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;

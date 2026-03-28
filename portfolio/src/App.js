import React, { useEffect, useState, useCallback, Suspense } from "react";
import $ from "jquery";
import "jquery-scrollify";

import Section from "./components/layout/Section";
import SectionsData from "./constants/Sections";
import BubbleEffect from "./components/BubbleEffect";
import "./App.css";
import { useLoader } from "./contexts/LoaderContext";
import { Atom } from "react-loading-indicators";
import Preloader from "./components/layout/PreLoader";
import Pages from "./constants/Pages";

function App() {
  const [activeSection, setActiveSection] = useState("about");
  const { isLoaded } = useLoader(); // centralized loader state

  const initializeScrollify = useCallback(() => {
    // Register easing — jQuery only ships "swing" and "linear" natively
    $.easing.easeInOutQuart = (x) =>
      x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;

    $(".js--navigate-items").on("click", ".js--navigate-link", (ev) => {
      ev.preventDefault();
      const path = $(ev.currentTarget).attr("href").replace("/", "");
      $.scrollify.move("#" + path);
    });

    $.scrollify({
      section: ".js--scrollify",
      sectionName: "section-name",
      updateHash: false,
      standardScrollElements: ".no-scrollify",
      overflowScroll: true,
      scrollSpeed: 1100,
      easing: "easeInOutQuart",
      before(index, sections) {
        const ref = sections[index].data("section-name");
        setActiveSection(ref);
        const newPath = ref === "about" ? "/" : `/${ref}`;
        window.history.replaceState(null, "", newPath);
      },
      afterRender() {
        $("body").css("overflow-x", "hidden");
        const initialPath = window.location.pathname.replace(/^\/|\/$/g, "");
        if (initialPath) {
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
      {/* Single shared galaxy background — rendered once for all sections */}
      <div className="fixed inset-0 z-0 bg-black">
        <Suspense fallback={null}>
          <Pages.GalaxyAnimation />
        </Suspense>
      </div>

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

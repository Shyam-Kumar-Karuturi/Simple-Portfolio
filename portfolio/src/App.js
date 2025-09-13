import React, { useEffect, useState } from "react";
import $ from "jquery";
import "jquery-scrollify";

import Section from "./components/Section";
import SectionsData from "./exports/Sections";
import BubbleEffect from "./components/BubbleEffect";
import "./App.css";
import Loader from "./components/Loader";

function App() {
  const [activeSection, setActiveSection] = useState("about");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading (you can replace with actual data/image loading checks)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) {
      const elements = {
        navigateItems: $(".js--navigate-items"),
      };

      elements.navigateItems.on("click", ".js--navigate-link", (ev) => {
        ev.preventDefault();
        const $this = $(ev.currentTarget);
        const hash = $this.attr("href");
        $.scrollify.move(hash);
      });

      $.scrollify({
        section: ".js--scrollify",
        sectionName: "section-name",
        standardScrollElements: ".no-scrollify",
        overflowScroll: true,
        before(index, sections) {
          const ref = sections[index].data("section-name");
          setActiveSection(ref);
        },
        afterRender() {
          $("body").css("overflow-x", "hidden");
        },
      });

      return () => {
        $.scrollify.destroy();
      };
    }
  }, [loading]);

  if (loading) {
    return <Loader />
  }

  return (
    <div className="app-container">
      <nav className="section-navigate js--navigate">
        <ul className="flex flex-col items-center section-navigate__items js--navigate-items">
          {SectionsData.map((section, index) => (
            <li key={index} className="section-navigate__item">
              <a
                href={`#${section.panelSection.toLowerCase()}`}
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
  );
}

export default App;

import { Suspense } from "react";
import Pages from "../../constants/Pages";

function Section({ section }) {
  const Component = section.component;

  return (
    <section
      className={`section__${section.name} is--scrolled js--scrollify ${section.zIndex} sticky top-0 fullHeight`}
      data-section-name={section.name}
    >
      <div className="absolute w-full h-full bg-black">
        <Suspense fallback={<div className="h-full w-full bg-black" />}>
          <Pages.GalaxyAnimation />
        </Suspense>
      </div>
      <div className={`${section.name === "about" ? "absolute" : ""} w-full top-0 left-0 p-4`}>
        <Suspense
          fallback={
            <div className="flex items-center justify-center h-screen">
              <div className="text-white text-xl">Loading...</div>
            </div>
          }
        >
          <Component />
        </Suspense>
      </div>
    </section>
  );
}

export default Section;
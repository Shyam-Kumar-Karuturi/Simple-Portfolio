import { Suspense } from "react";

function Section({ section }) {
  const Component = section.component;

  return (
    <section
      className={`section__${section.name} is--scrolled js--scrollify ${section.zIndex} sticky top-0 fullHeight bg-black`}
      data-section-name={section.name}
    >
      <div className={`${section.name === "about" ? "absolute" : "relative"} w-full top-0 left-0 p-4`}>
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
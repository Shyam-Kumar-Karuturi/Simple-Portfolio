import Pages from "../exports/Pages";

function Section({ section }) {
  const Component = section.component;
  return (
    <section
      className={`section__${section.name} is--scrolled js--scrollify ${section.zIndex} sticky top-0 fullHeight`}
      data-section-name={section.name}
    >
      <div className="absolute w-full h-full bg-black">
        <Pages.GalaxyAnimation />
      </div>
      <div className={`${section.name === "about" ? "absolute" : ""} w-full top-0 left-0 p-4`}>
        <Component />
      </div>
    </section>
  );
}

export default Section;
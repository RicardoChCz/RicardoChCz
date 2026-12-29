const sections = ["Experience", "Research", "Skills"];

// "home" is the path from the current page to the home page: "" or "../".
export default function Header({ home = "", current }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <a className="brand" href={`${home}#home`}>RicardoChCz</a>
        <nav aria-label="Main">
          {sections.map((s) => (
            <a key={s} href={`${home}#${s.toLowerCase()}`}>{s}</a>
          ))}
          <a href={`${home}projects/`} aria-current={current === "projects" ? "page" : undefined}>Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
    </>
  );
}

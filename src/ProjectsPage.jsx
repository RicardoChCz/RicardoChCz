import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import { projectGroups } from "./projects-content.js";

export default function ProjectsPage() {
  return (
    <>
      <Header home="../" current="projects" />
      <main id="main" className="band">
        <div className="wrap">
          <h1>Projects</h1>
          {projectGroups.map((group) => (
            <section key={group.title} className="group">
              <h2>{group.title}</h2>
              <p>{group.intro}</p>
              <ul className="projects">
                {group.projects.map((p) => (
                  <li key={p.title}>
                    <div className="shot">
                      <img className={p.tall ? "tall" : ""} src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" />
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.detail}</p>
                    {p.href && <p><a href={p.href}>{p.linkLabel ?? `Open ${p.title}`}</a></p>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

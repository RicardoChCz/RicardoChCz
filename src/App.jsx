import { useEffect } from "react";
import photo from "./assets/ricardo.webp";
import HeroCanvas from "./components/HeroCanvas.jsx";
import ComplexExplorer from "./components/ComplexExplorer.jsx";
import { education, email, figures, jobs, links, outreach, projects, research, skills } from "./content.js";

const sections = ["Experience", "Research", "Skills", "Projects", "Contact"];

export default function App() {
  // The sections do not exist yet when the browser first looks for the #anchor.
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <a className="brand" href="#home">RicardoChCz</a>
        <nav aria-label="Sections">
          {sections.map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`}>{s}</a>
          ))}
        </nav>
      </header>

      <main id="main">
        <section id="home" className="hero">
          <HeroCanvas />
          <div className="wrap hero-grid">
            <div className="hero-text">
              <h1>Ricardo Chávez Cáliz</h1>
              <p className="lead">Data engineer and mathematician</p>
              <p>
                I build cloud data platforms and pipelines with Python, SQL, Spark, Databricks and Azure. I came to
                engineering from algebraic topology and graph theory.
              </p>
              <p className="actions">
                <a className="button" href="#contact">Contact me</a>
                <a href="#experience">See my experience</a>
              </p>
            </div>
            <img className="portrait" src={photo} width="354" height="354" alt="Ricardo Chávez Cáliz" />
          </div>
        </section>

        <section className="figures" aria-label="Key figures">
          <dl className="wrap">
            {figures.map((f) => (
              <div key={f.value}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="experience" className="band">
          <div className="wrap">
            <h2>Experience</h2>
            <ol className="jobs">
              {jobs.map((j) => (
                <li key={j.dates}>
                  <p className="dates">{j.dates}</p>
                  <div>
                    <h3>{j.role}, {j.company}</h3>
                    {j.client && <p className="client">Client: {j.client}</p>}
                    <p>{j.summary}</p>
                    {j.points && <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>}
                    <p className="stack">{j.stack}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h2 className="second">Education</h2>
            <ol className="jobs">
              {education.map((e) => (
                <li key={e.title}>
                  <p className="dates">{e.dates}</p>
                  <div>
                    <h3>{e.title}, {e.place}</h3>
                    <p>{e.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="research" className="band blue">
          <div className="wrap split">
            <div>
              <h2>Research</h2>
              <p>
                My work in mathematics was in algebraic topology, which studies shapes through their pieces and holes.
                Stochastic topology asks what those shapes look like when they are random.
              </p>
              <ul className="works">
                {research.map((r) => (
                  <li key={r.title}>
                    <h3>{r.title}</h3>
                    <p>{r.detail}</p>
                  </li>
                ))}
              </ul>
              <p>{outreach}</p>
              <p>
                I have also written about mathematics in Spanish on <a href="https://blog.ricardochcz.com/">my blog</a>.
              </p>
            </div>
            <ComplexExplorer />
          </div>
        </section>

        <section id="skills" className="band">
          <div className="wrap">
            <h2>Skills</h2>
            <dl className="skills">
              {skills.map((s) => (
                <div key={s.area}>
                  <dt>{s.area}</dt>
                  {s.items.map((i) => <dd key={i}>{i}</dd>)}
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="projects" className="band deep">
          <div className="wrap">
            <h2>Earlier frontend projects</h2>
            <p>Web and mobile work from 2016 to 2019, before I moved to data engineering.</p>
            <ul className="projects">
              {projects.map((p) => (
                <li key={p.title}>
                  <div className="shot">
                    <img className={p.tall ? "tall" : ""} src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" />
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.detail}</p>
                  {p.href && <p><a href={p.href}>Open the {p.title} demo</a></p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer id="contact" className="band contact">
        <div className="wrap">
          <h2>Contact</h2>
          <a className="email" href={`mailto:${email}`}>{email}</a>
          <ul>
            {links.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  );
}

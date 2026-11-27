import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { SelectedWork } from "./selected-work";

const base = import.meta.env.BASE_URL;
const asset = (path: string) => `${base}${path}`;
const params = new URLSearchParams(window.location.search);
const workOnly = params.get("view") === "work";

const copy = {
  homeLabel: "Olena Hryhorieva - home",
  nav: {
    work: "Work",
    approach: "Approach",
    interiors: "Interiors",
    about: "About",
    contact: "Contact",
  },
  hero: {
    eyebrow: "Residential Interiors · FF&E Curation · Space Planning",
    firstName: "Olena",
    lastName: "Hryhorieva",
    role: "Interior Stylist & FF&E Coordinator",
    intro:
      "Turning interior concepts into real rooms — pairing material sensibility and concept boards with scaled floor plans, retail sourcing, and clear budgets for design studios and residential spaces.",
    primaryCta: "View selected work",
    portraitAlt: "Olena Hryhorieva at her desk with a furniture sketch",
  },
  approach: {
    eyebrow: "Working method",
    title: "From observation to object",
    steps: [
      {
        title: "Observe",
        description:
          "A daily friction, spatial limitation, cultural reference, or remembered form.",
      },
      {
        title: "Frame",
        description:
          "The intended use, human interaction, scale, ergonomics, and emotional tone.",
      },
      {
        title: "Explore",
        description:
          "Silhouettes, proportions, materials, color relationships, and alternative forms.",
      },
      {
        title: "Develop",
        description:
          "A clearer concept ready for feedback, 3D development, prototyping, or production dialogue.",
      },
    ],
  },
  about: {
    eyebrow: "About",
    title: "A visual eye moving toward tangible form.",
    paragraphs: [
      "My ideas often begin with an observation, a cultural reference, or a form captured in a quick sketch. I then develop the concept through its intended use, silhouette, ergonomics, and possible materials.",
      "My work combines hand sketches, concept modeling in 3D software, and AI-assisted visualization. I use standalone images and room scenes to study how a product’s proportions, materials and finishes read in context.",
      "My background in visual styling, international textile & material sourcing, and U.S. luxury retail informs how I evaluate color, fabric feel and proportions. For room projects, I pair concept visuals with real shoppable sourcing and short makeover videos.",
    ],
    skillsLabel: "Core strengths and tools",
    skills: [
      "Concept development",
      "Hand sketching",
      "Material & color research",
      "Spatial problem solving",
      "3D concept development",
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "From an idea to a thoughtful object.",
  },
  footer: {
    copyright: "© 2026 Olena Hryhorieva",
    practice: "Interior Styling & FF&E Coordination",
    backToTop: "Back to top ↑",
  },
} as const;

function Arrow({ down = false }: { down?: boolean }) {
  return <span aria-hidden="true">{down ? "↓" : "↗"}</span>;
}

function App() {
  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <header className="site-header">
        <a className="monogram" href="#top" aria-label={copy.homeLabel}>
          OH
        </a>
        <nav aria-label="Primary navigation">
          <a href="#home-decor">{copy.nav.work}</a>
          <a href="#interiors">{copy.nav.interiors}</a>
          <a className="approach-link" href="#approach">{copy.nav.approach}</a>
          <a href="#about">{copy.nav.about}</a>
          {!workOnly && <a href="#contact">{copy.nav.contact}</a>}
        </nav>
      </header>

      <main id="top">
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">{copy.hero.eyebrow}</p>
            <h1 id="hero-title">
              {copy.hero.firstName}
              <br />
              {copy.hero.lastName}
            </h1>
            <h2>{copy.hero.role}</h2>
            <p className="hero-intro">{copy.hero.intro}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#home-decor">
                {copy.hero.primaryCta} <Arrow down />
              </a>
            </div>
          </div>

          <figure className="hero-art">
            <img
              src={asset("images/olena-at-work.webp")}
              alt={copy.hero.portraitAlt}
              width={1672}
              height={941}
              fetchPriority="high"
            />
          </figure>
        </section>

        <SelectedWork asset={asset} />

        <section className="approach section-shell" id="approach" aria-labelledby="approach-title">
          <div className="section-heading">
            <p className="eyebrow">{copy.approach.eyebrow}</p>
            <h2 id="approach-title">{copy.approach.title}</h2>
          </div>
          <ol className="method-grid">
            {copy.approach.steps.map((step, index) => (
              <li key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="about section-shell" id="about" aria-labelledby="about-title">
          <div className="about-title">
            <p className="eyebrow">{copy.about.eyebrow}</p>
            <h2 id="about-title">{copy.about.title}</h2>
          </div>
          <div className="about-copy">
            {copy.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul className="skill-list" aria-label={copy.about.skillsLabel}>
              {copy.about.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </section>

        {!workOnly && <section className="contact section-shell" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow">{copy.contact.eyebrow}</p>
          <h2 id="contact-title">{copy.contact.title}</h2>
          <a className="email-link" href="mailto:info@hryhorieva.space">
            info@hryhorieva.space <Arrow />
          </a>
        </section>}
      </main>

      <footer className="site-footer section-shell">
        <span>{copy.footer.copyright}</span>
        <span>{copy.footer.practice}</span>
        <a href="#top">{copy.footer.backToTop}</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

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
    portraitAlt: "Olena Hryhorieva at her desk with an interior floor plan",
  },
  approach: {
    eyebrow: "Working method",
    title: "From concept to specification",
    steps: [
      {
        title: "Plan",
        description:
          "Room dimensions, circulation clearances, functional zones, and furniture footprints laid out to scale.",
      },
      {
        title: "Curate",
        description:
          "Palette, finishes, upholstery durability, lighting, and cohesive retail or trade selections aligned to the brief.",
      },
      {
        title: "Verify",
        description:
          "Cross-checking real SKUs, dimensions, undertones, lead times, and budgets before anything goes to order.",
      },
      {
        title: "Deliver",
        description:
          "Structured FF&E schedules, vendor links, and clear presentation decks ready for studio review and procurement.",
      },
    ],
  },
  about: {
    eyebrow: "About",
    title: "Material sensibility backed by operational precision.",
    paragraphs: [
      "I bridge visual curation and studio procurement—pairing material sensibility, spatial balance, and clear 2D layouts with structured FF&E schedules, verified U.S. retail sourcing, and accurate budgeting.",
      "Before focusing on residential interiors and FF&E coordination, I spent over five years managing international imports and supply-chain operations—including three years inside an active interior design studio coordinating custom furniture and architectural wood orders, followed by luxury brand coordination in Kyiv and Paris and three years supervising luxury retail operations in Los Angeles.",
      "Alongside residential space planning and sourcing, I continue developing original furniture and lighting sketches and use basic 3D layouts (SketchUp and Blender) plus AI-assisted visuals strictly as early concept references.",
    ],
    skillsLabel: "Core strengths and tools",
    skills: [
      "FF&E scheduling & procurement",
      "Scaled 2D space planning",
      "Material & finish curation",
      "Vendor & delivery coordination",
      "SketchUp & Blender (Basic 3D)",
      "Studio Designer & Programa (familiarity)",
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Ready to support your next interior project.",
  },
  footer: {
    copyright: "© 2026 Olena Hryhorieva",
    practice: "Interior Styling & FF&E Coordination",
    backToTop: "Back to top ↑",
  },
} as const;

function Arrow() {
  return <span aria-hidden="true">↗</span>;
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
          <a href="#interiors">{copy.nav.interiors}</a>
          <a href="#home-decor">{copy.nav.work}</a>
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

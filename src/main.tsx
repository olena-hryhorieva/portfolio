import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import "./language.css";
import { SelectedWork } from "./selected-work";

type Language = "uk" | "en";

const base = import.meta.env.BASE_URL;
const asset = (path: string) => `${base}${path}`;
const params = new URLSearchParams(window.location.search);
const workOnly = params.get("view") === "work";

const translations = {
  uk: {
    metaTitle: "Олена Григор’єва — дизайн меблів і стилістика інтер’єру",
    metaDescription:
      "Авторські концепції меблів та освітлення, візуалізація предметів в інтер’єрі й підготовка житла до оренди.",
    languageLabel: "Оберіть мову",
    homeLabel: "Олена Григор’єва - головна сторінка",
    nav: {
      work: "Роботи",
      approach: "Метод",
      interiors: "Інтер’єри",
      services: "Послуги",
      about: "Про мене",
      contact: "Контакти",
    },
    hero: {
      eyebrow: "Концепти меблів / AI-стейджинг товарів / Стилістика інтер’єру",
      firstName: "Олена",
      lastName: "Григор’єва",
      role: "Концепт-дизайнерка меблів та AI-стилістка інтер’єру",
      intro:
        "Створюю авторські концепти меблів, показую реальні товари брендів у фотореалістичних інтер’єрних сценах і виконую віддалений стейджинг кімнат із реальним підбором товарів у США.",
      primaryCta: "Переглянути вибрані роботи",
      secondaryCta: "Формати співпраці",
      portraitAlt: "Олена Григор’єва за столом з ескізом меблів",
    },
    services: {
      eyebrow: "Послуги",
      title: "Формати співпраці",
      cards: [
        {
          id: "brand-pilot",
          tag: "Для брендів меблів, світла та декору",
          title: "Інтер’єрні сцени для каталогу та концепти меблів",
          offers: [
            {
              name: "Предмет в інтер’єрі (5 сцен)",
              meta: "3 дні",
              detail:
                "Перетворюю цехове або студійне фото вашого виробу на п’ять інтер’єрних сцен для картки товару, сайту й соцмереж — зі збереженням точних пропорцій, форми й фактури, без витрат на фотостудію.",
            },
            {
              name: "Оновлення каталогу (15 сцен · 3–5 виробів)",
              meta: "1 тиждень",
              detail:
                "Цілісна серія інтер’єрних кадрів для кількох бестселерів або варіантів оздоблення в єдиній стилістиці для онлайн-магазину й реклами.",
            },
            {
              name: "Авторський концепт меблів",
              meta: "Індивідуальний обсяг",
              detail:
                "Розроблення нового предмета або модульної системи рівня «Тихої галереї»: від ескізу до візуалізацій в інтер’єрі, палітри реальних матеріалів і ключових вузлів.",
            },
          ],
          cta: "Запитати вартість проєкту",
          href: "mailto:info@hryhorieva.space?subject=Brand%20Visuals%20%26%20Concepts%20Inquiry",
        },
        {
          id: "room-sourcing",
          tag: "Для житла під оренду та інтер’єрних студій",
          title: "Віддалена стилізація кімнат і підбір товарів у США",
          offers: [
            {
              name: "Оновлення Keep & Style",
              meta: "2–3 дні",
              detail:
                "Візуальне оновлення на базі наявних меблів плюс до 10 реальних позицій із магазинів США з посиланнями, габаритами й цінами.",
            },
            {
              name: "Повне оновлення кімнати та підбір",
              meta: "3–4 дні",
              detail:
                "Концепція кімнати, рекомендації щодо розстановки та до 20 підібраних товарів із резервними замінами для ключових позицій.",
            },
            {
              name: "Проєктна підтримка студій",
              meta: "Проєктно / погодинно",
              detail:
                "Віддалена допомога дизайн-командам із візуальними концептами, мудбордами та підбором меблів і декору.",
            },
          ],
          cta: "Обговорити проєкт і вартість",
          href: "mailto:info@hryhorieva.space?subject=Room%20Styling%20%26%20Sourcing%20Inquiry",
        },
      ],
      scope:
        "Межі послуг: лише віддалені концепти меблів, візуалізація товарів, декорування та підбір меблів і декору (FF&E). Архітектурні креслення, перепланування й будівельні норми не входять у послугу.",
    },
    approach: {
      eyebrow: "Метод роботи",
      title: "Від спостереження до предмета",
      steps: [
        {
          title: "Спостереження",
          description:
            "Щоденна незручність, просторове обмеження, культурний образ або форма, що залишилася в пам’яті.",
        },
        {
          title: "Формулювання",
          description:
            "Сценарій використання, взаємодія з людиною, масштаб, ергономіка та емоційний тон.",
        },
        {
          title: "Пошук",
          description:
            "Варіанти силуету, пропорцій, матеріалів, колористики та альтернативної форми.",
        },
        {
          title: "Розвиток",
          description:
            "Уточнена концепція, готова до обговорення, 3D-опрацювання, прототипування або діалогу з виробництвом.",
        },
      ],
    },
    about: {
      eyebrow: "Про мене",
      title: "Візуальне мислення, спрямоване до матеріальної форми.",
      paragraphs: [
        "Мої ідеї часто починаються зі спостереження, культурного образу або форми, зафіксованої швидким ескізом. Далі я розвиваю концепцію через сценарій використання, силует, ергономіку й можливі матеріали.",
        "У своїх роботах я поєдную ручні ескізи, 3D-опрацювання у Blender та візуалізації за допомогою ШІ. Мені важливо показати, як форма, світло й матеріал предмета працюють у конкретному інтер’єрі.",
        "Досвід у візуальній стилістиці, міжнародному підборі та імпорті тканин і матеріалів, а також робота в американському преміальному ритейлі допомагають мені точно працювати з кольором, фактурою й пропорціями. В інтер’єрних проєктах я поєдную концепт-візуалізацію з реальним підбором товарів і короткими відео.",
      ],
      skillsLabel: "Основні навички та інструменти",
      skills: [
        "Розроблення концепцій",
        "Ескізування від руки",
        "Дослідження матеріалів і кольору",
        "Просторове мислення",
        "3D-опрацювання концепцій",
      ],
    },
    contact: {
      eyebrow: "Контакти",
      title: "Від ідеї до продуманого предметного рішення.",
      description:
        "Відкрита до співпраці з меблевими брендами, інтер’єрними студіями та приватними клієнтами.",
    },
    footer: {
      copyright: "© 2026 Олена Григор’єва",
      practice: "Концепт-дизайн меблів і предметів",
      backToTop: "На початок ↑",
    },
  },
  en: {
    metaTitle: "Olena Hryhorieva — Furniture Design and Interior Styling",
    metaDescription:
      "Original furniture and lighting concepts, product visualization in interiors, and residential styling.",
    languageLabel: "Choose language",
    homeLabel: "Olena Hryhorieva - home",
    nav: {
      work: "Work",
      approach: "Approach",
      interiors: "Interiors",
      services: "Services",
      about: "About",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Furniture Concepts / AI Product Staging / Interior Styling",
      firstName: "Olena",
      lastName: "Hryhorieva",
      role: "Furniture Concept Designer & AI Interior Visual Stylist",
      intro:
        "I design original furniture concepts, place real brand products into photorealistic interior scenes, and deliver remote room styling with real U.S. retail sourcing.",
      primaryCta: "View selected work",
      secondaryCta: "Services & formats",
      portraitAlt: "Olena Hryhorieva at her desk with a furniture sketch",
    },
    services: {
      eyebrow: "Services",
      title: "How we can work together",
      cards: [
        {
          id: "brand-pilot",
          tag: "For Furniture & Lighting Brands",
          title: "Product Scenes & Collection Concepts",
          offers: [
            {
              name: "Product in Context (5 Interior Scenes)",
              meta: "3 days",
              detail:
                "Turn a workshop or studio photo of your piece into five editorial room scenes for product pages, lookbooks and social media — preserving your exact shape, proportions and finish, with no photoshoot logistics.",
            },
            {
              name: "Catalog Refresh Pack (15 Scenes · 3–5 Pieces)",
              meta: "1 week",
              detail:
                "A cohesive set of interior visuals across multiple bestsellers or finishes, styled consistently for your online store and ad campaigns.",
            },
            {
              name: "Original Furniture Concept",
              meta: "Custom scope",
              detail:
                "A bespoke piece or modular system concept (like Quiet Gallery) developed from hand sketch through interior visuals, real material palette and key assembly details.",
            },
          ],
          cta: "Request a quote",
          href: "mailto:info@hryhorieva.space?subject=Brand%20Visuals%20%26%20Concepts%20Inquiry",
        },
        {
          id: "room-sourcing",
          tag: "For Rental Properties & Design Studios",
          title: "Remote Room Styling & U.S. Sourcing",
          offers: [
            {
              name: "Keep & Style Refresh",
              meta: "2–3 days",
              detail:
                "Visual refresh around existing furniture plus up to 10 shoppable U.S. retail items with direct links, dimensions and current prices.",
            },
            {
              name: "Full Room Refresh & Sourcing",
              meta: "3–4 days",
              detail:
                "Complete room styling direction, layout notes and up to 20 sourced items with backup alternatives for key pieces.",
            },
            {
              name: "Remote Studio Support",
              meta: "Project-based",
              detail:
                "Project-based concept visualization, mood boards and furniture sourcing for interior design teams.",
            },
          ],
          cta: "Discuss project & pricing",
          href: "mailto:info@hryhorieva.space?subject=Room%20Styling%20%26%20Sourcing%20Inquiry",
        },
      ],
      scope:
        "Scope: remote furniture concepts, product visualization, interior styling and FF&E sourcing only. Architectural drawings, structural changes and building permits are outside scope.",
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
        "My work combines hand sketches, concept modeling in Blender, and AI-assisted visualization. I use standalone images and room scenes to study how a product’s proportions, materials and finishes read in context.",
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
      description:
        "I work with furniture and home decor brands, interior design teams, and private clients.",
    },
    footer: {
      copyright: "© 2026 Olena Hryhorieva",
      practice: "Furniture & Object Concept Design",
      backToTop: "Back to top ↑",
    },
  },
} as const;

function getInitialLanguage(): Language {
  const requested = params.get("lang");
  if (requested === "en" || requested === "uk") return requested;
  try {
    const savedLanguage = window.localStorage.getItem("olena-portfolio-language");
    return savedLanguage === "uk" ? "uk" : "en";
  } catch {
    return "en";
  }
}

function Arrow({ down = false }: { down?: boolean }) {
  return <span aria-hidden="true">{down ? "↓" : "↗"}</span>;
}

function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const t = translations[language];
  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: "instant" });
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.metaTitle;
    document
      .querySelector<HTMLMetaElement>('meta[name="description"]')
      ?.setAttribute("content", t.metaDescription);
    try {
      window.localStorage.setItem("olena-portfolio-language", language);
    } catch {
      // The language still works when browser storage is unavailable.
    }
  }, [language, t.metaDescription, t.metaTitle]);

  return (
    <>
      <header className="site-header">
        <a className="monogram" href="#top" aria-label={t.homeLabel}>
          OH
        </a>
        <div className="header-controls">
          <nav aria-label={language === "uk" ? "Основна навігація" : "Primary navigation"}>
            <a href="#home-decor">{t.nav.work}</a>
            <a href="#interiors">{t.nav.interiors}</a>
            <a href="#services">{t.nav.services}</a>
            <a className="approach-link" href="#approach">{t.nav.approach}</a>
            <a href="#about">{t.nav.about}</a>
            {!workOnly && <a href="#contact">{t.nav.contact}</a>}
          </nav>
          <div className="language-switch" role="group" aria-label={t.languageLabel}>
            <button
              type="button"
              aria-pressed={language === "en"}
              onClick={() => setLanguage("en")}
            >
              EN
            </button>
            <button
              type="button"
              aria-pressed={language === "uk"}
              onClick={() => setLanguage("uk")}
            >
              UA
            </button>
          </div>
        </div>
      </header>

      <main id="top" lang={language}>
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1 id="hero-title">
              {t.hero.firstName}
              <br />
              {t.hero.lastName}
            </h1>
            <h2>{t.hero.role}</h2>
            <p className="hero-intro">{t.hero.intro}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#home-decor">
                {t.hero.primaryCta} <Arrow down />
              </a>
              <a className="text-link" href="#services">
                {t.hero.secondaryCta} <Arrow />
              </a>
            </div>
          </div>

          <figure className="hero-art">
            <img
              src={asset("images/olena-at-work.webp")}
              alt={t.hero.portraitAlt}
              width={1672}
              height={941}
              fetchPriority="high"
            />
          </figure>
        </section>

        <SelectedWork language={language} asset={asset} />

        <section className="services section-shell" id="services" aria-labelledby="services-title">
          <div className="section-heading">
            <p className="eyebrow">{t.services.eyebrow}</p>
            <h2 id="services-title">{t.services.title}</h2>
          </div>
          <div className="services-grid">
            {t.services.cards.map((card) => (
              <article className="service-card" key={card.id}>
                <p className="service-tag">{card.tag}</p>
                <h3>{card.title}</h3>
                <ul className="service-offers">
                  {card.offers.map((offer) => (
                    <li key={offer.name}>
                      <div className="service-offer-head">
                        <strong>{offer.name}</strong>
                        <span className="service-offer-meta">{offer.meta}</span>
                      </div>
                      <p>{offer.detail}</p>
                    </li>
                  ))}
                </ul>
                {!workOnly && (
                  <a className="text-link service-cta" href={card.href}>
                    {card.cta} <Arrow />
                  </a>
                )}
              </article>
            ))}
          </div>
          <p className="services-scope">{t.services.scope}</p>
        </section>

        <section className="approach section-shell" id="approach" aria-labelledby="approach-title">
          <div className="section-heading">
            <p className="eyebrow">{t.approach.eyebrow}</p>
            <h2 id="approach-title">{t.approach.title}</h2>
          </div>
          <ol className="method-grid">
            {t.approach.steps.map((step, index) => (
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
            <p className="eyebrow">{t.about.eyebrow}</p>
            <h2 id="about-title">{t.about.title}</h2>
          </div>
          <div className="about-copy">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul className="skill-list" aria-label={t.about.skillsLabel}>
              {t.about.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </section>

        {!workOnly && <section className="contact section-shell" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h2 id="contact-title">{t.contact.title}</h2>
          <p>{t.contact.description}</p>
          <a className="email-link" href="mailto:info@hryhorieva.space">
            info@hryhorieva.space <Arrow />
          </a>
        </section>}
      </main>

      <footer className="site-footer section-shell" lang={language}>
        <span>{t.footer.copyright}</span>
        <span>{t.footer.practice}</span>
        <a href="#top">{t.footer.backToTop}</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

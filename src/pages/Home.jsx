import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Balance from "../components/Balance.jsx";
import Reveal from "../components/Reveal.jsx";
import "../styles/home.css";
import LightHero from "../hero/LightHero.jsx";
import { site } from "../hero/mizan.js";
import { useTheme } from "../hooks/useTheme.jsx";
import "../hero/mizan.css";

export default function Home() {
  const { t, dir } = useLang();
  const { isDark } = useTheme();
  usePageTitle(null);

  return (
    <main id="main">
      <LightHero site={site} dark={isDark} rtl={dir === "rtl"}>
        <p className="hero__badge">{t.hero.badge}</p>
        <h1 className="hero__title">{t.hero.title}<em>{t.hero.titleAccent}</em></h1>
        <p className="hero__text">{t.hero.text}</p>
      </LightHero>
      <div className="wrap"><Balance /></div>

      <section className="sec">
        <div className="wrap">
          <p className="sec__label">{t.practice.eyebrow}</p>
          <h2 className="sec__title">{t.practice.title}</h2>
          <p className="sec__lead">{t.practice.subtitle}</p>
          <ul className="areas">
            {t.practice.items.map((item) => (
              <li key={item.id}>
                <Link to={`/practice/${item.slug}`} className="area">
                  <span className="area__name">{item.title}</span>
                  <span className="area__text">{item.text}</span>
                  <span className="area__tags">{item.tags.join(" · ")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec sec--alt">
        <div className="wrap">
          <p className="sec__label">{t.about.eyebrow}</p>
          <h2 className="sec__title">{t.about.title}</h2>
          <p className="sec__lead">{t.about.text}</p>
          <Link to="/about" className="sec__more">{t.nav.about}</Link>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="sec__label">{t.team.eyebrow}</p>
          <h2 className="sec__title">{t.team.title}</h2>
          <div className="people">
            {t.team.items.map((person) => (
              <Reveal key={person.slug} className="person">
                <Link to={`/team/${person.slug}`}>
                  <span className="person__initials">{person.initials}</span>
                  <span className="person__name">{person.name}</span>
                  <span className="person__role">{person.role}</span>
                  <span className="person__focus">{person.focus}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--alt">
        <div className="wrap">
          <p className="sec__label">{t.testimonials.eyebrow}</p>
          <h2 className="sec__title">{t.testimonials.title}</h2>
          <div className="quotes">
            {t.testimonials.items.map((item) => (
              <Reveal key={item.name} className="quote">
                <p className="quote__text">{item.quote}</p>
                <p className="quote__who">{item.name}{item.role ? ` · ${item.role}` : ""}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

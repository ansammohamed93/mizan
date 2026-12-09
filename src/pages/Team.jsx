import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Reveal from "../components/Reveal.jsx";

export default function Team() {
  const { t } = useLang();
  usePageTitle(t.nav.team);
  return (
    <main id="main" className="page">
      <div className="wrap">
        <header className="page__head">
          <p className="page__label">{t.team.eyebrow}</p>
          <h1>{t.team.title}</h1>
          <p className="page__lead">{t.team.subtitle}</p>
        </header>
        <div className="people people--full">
          {t.team.items.map((person) => (
            <Reveal key={person.slug} className="person">
              <Link to={`/team/${person.slug}`}>
                <span className="person__initials">{person.initials}</span>
                <span className="person__name">{person.name}</span>
                <span className="person__role">{person.role}</span>
                <span className="person__focus">{person.focus}</span>
                <span className="person__years">{person.years} {t.team.yearsLabel}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}

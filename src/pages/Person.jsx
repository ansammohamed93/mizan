import { Link, useParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Person() {
  const { t } = useLang();
  const { id } = useParams();
  const person = t.team.items.find((p) => p.slug === id) || t.team.items[0];
  usePageTitle(person.name);
  const others = t.team.items.filter((p) => p.slug !== person.slug);

  return (
    <main id="main" className="page">
      <div className="wrap">
        <p className="crumb"><Link to="/team">{t.nav.team}</Link> / {person.name}</p>
        <div className="profile">
          <span className="profile__initials">{person.initials}</span>
          <div>
            <h1>{person.name}</h1>
            <p className="profile__role">{person.role}</p>
            <p className="profile__focus">{person.focus}</p>
            <p className="profile__years">{person.years} {t.team.yearsLabel}</p>
            <Link to="/contact" className="btn">{t.common.consult}</Link>
          </div>
        </div>
        <div className="others">
          {others.map((other) => (
            <Link key={other.slug} to={`/team/${other.slug}`} className="others__card">
              <span className="others__name">{other.name}</span>
              <span className="others__text">{other.role}</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

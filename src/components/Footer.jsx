import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import Contacts from "./Contacts.jsx";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="foot">
      <div className="wrap foot__in">
        <div>
          <p className="foot__name">{t.common.firmName}</p>
          <p className="foot__suf">{t.common.firmSuffix}</p>
          <p className="foot__about">{t.footer.about}</p>
          <p className="foot__city">{t.common.city}</p>
        </div>
        <div>
          <p className="foot__title">{t.footer.linksTitle}</p>
          <Link to="/practice" className="foot__link">{t.nav.practice}</Link>
          <Link to="/team" className="foot__link">{t.nav.team}</Link>
          <Link to="/contact" className="foot__link">{t.nav.contact}</Link>
        </div>
        <div>
          <p className="foot__title">{t.footer.contactTitle}</p>
          <Contacts />
        </div>
      </div>
      <div className="wrap foot__bottom">
        <span>© {new Date().getFullYear()} {t.common.firmName}. {t.footer.rights}</span>
        <span>Designed and developed by {t.site.designer}</span>
      </div>
    </footer>
  );
}

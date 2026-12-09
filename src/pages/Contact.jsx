import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Contacts from "../components/Contacts.jsx";

export default function Contact() {
  const { t } = useLang();
  usePageTitle(t.nav.contact);
  return (
    <main id="main" className="page">
      <div className="wrap narrow">
        <header className="page__head">
          <p className="page__label">{t.consultation.eyebrow}</p>
          <h1>{t.consultation.title}</h1>
          <p className="page__lead">{t.consultation.subtitle}</p>
        </header>
        <ol className="steps">
          {t.consultation.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <div className="contactrow">
          <Contacts />
          <p className="contactrow__city">{t.common.city}</p>
        </div>
        <p className="page__note">{t.consultation.asideText}</p>
      </div>
    </main>
  );
}

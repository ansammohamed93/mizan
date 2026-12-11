import { useState } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import { AREAS } from "../content/practice.js";
import Contacts from "../components/Contacts.jsx";

// فورم الاستشارة: بيبني رسالة واتساب جاهزة، ومفيش سيرفر.
export default function Contact() {
  const { t, lang } = useLang();
  const p = t.pages.contact;
  const f = t.form;
  usePageTitle(p.title);

  const [form, setForm] = useState({ name: "", phone: "", area: "", notes: "" });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState({});

  const set = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = f.required;
    if (!/^01[0-9]{9}$/.test(form.phone.replace(/\s/g, ""))) next.phone = f.phoneBad;
    if (!form.area) next.area = f.required;
    setErr(next);
    if (Object.keys(next).length) return;
    setSent(true);
  };

  const message = `${f.intro}\n${f.name}: ${form.name}\n${f.phone}: ${form.phone}\n${f.area}: ${form.area}\n${f.notes}: ${form.notes}`;
  const wa = `${site.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <div className="inner">
      <header className="inner__head container">
        <span className="eyebrow">{p.eyebrow}</span>
        <h1>{p.title}</h1>
        <p>{p.lead}</p>
      </header>

      <div className="container contact">
        <div className="contact__form">
          <h2>{f.title}</h2>
          <p className="contact__lead">{f.lead}</p>
          {sent ? (
            <div className="contact__ok">
              <h3>{f.okTitle}</h3>
              <p>{f.okText}</p>
              <a className="btn btn--seal" href={wa} target="_blank" rel="noreferrer">{f.okWhatsapp}</a>
              <button className="contact__again" onClick={() => { setSent(false); setForm({ name: "", phone: "", area: "", notes: "" }); }}>{f.okReset}</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <label>
                <span>{f.name}</span>
                <input value={form.name} onChange={set("name")} autoComplete="name" />
                {err.name ? <em>{err.name}</em> : null}
              </label>
              <label>
                <span>{f.phone}</span>
                <input value={form.phone} onChange={set("phone")} inputMode="tel" dir="ltr" autoComplete="tel" />
                {err.phone ? <em>{err.phone}</em> : null}
              </label>
              <label>
                <span>{f.area}</span>
                <select value={form.area} onChange={set("area")}>
                  <option value="" disabled>{f.areaPick}</option>
                  {AREAS.map((a) => <option key={a.id} value={a[lang].name}>{a[lang].name}</option>)}
                </select>
                {err.area ? <em>{err.area}</em> : null}
              </label>
              <label>
                <span>{f.notes}</span>
                <textarea value={form.notes} onChange={set("notes")} rows={3} placeholder={f.notesHint} />
              </label>
              <button className="btn btn--seal" type="submit">{f.submit}</button>
            </form>
          )}
        </div>

        <aside className="contact__side">
          <div className="visit__block">
            <h2>{t.hours.dir}</h2>
            <p>{lang === "ar" ? site.address.ar : site.address.en}</p>
          </div>
          <div className="visit__block">
            <h2>{t.hours.eyebrow}</h2>
            <p>{lang === "ar" ? site.hours.ar : site.hours.en}</p>
            <p className="muted">{lang === "ar" ? site.closed.ar : site.closed.en}</p>
          </div>
          <div className="visit__block">
            <h2>{t.hours.call}</h2>
            <a className="visit__tel" href={`tel:${site.phone.replace(/\s/g, "")}`} dir="ltr">{site.phone}</a>
            <Contacts className="contacts--row" />
          </div>
        </aside>
      </div>
    </div>
  );
}

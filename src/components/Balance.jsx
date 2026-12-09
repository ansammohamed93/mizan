import { useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";

const ORDER = ["corporate", "realestate", "family", "employment", "criminal", "arbitration"];
const PIVOT = { x: 280, y: 128 };
const R_IN = 104;
const R_OUT = 122;

function tick(angle, r) {
  const rad = (angle * Math.PI) / 180;
  return { x: PIVOT.x + Math.sin(rad) * r, y: PIVOT.y - Math.cos(rad) * r };
}

export default function Balance() {
  const { t } = useLang();
  const c = t.compass;
  const [picked, setPicked] = useState({});

  const answered = Object.keys(picked).length;
  const areaId = picked.matter ? picked.matter.area : null;
  const idx = areaId ? ORDER.indexOf(areaId) : -1;
  const angle = idx < 0 ? 0 : -30 + idx * 12;

  const lean = (picked.papers ? picked.papers.lean : 0) + (picked.stance ? picked.stance.lean : 0);
  const routeKey = answered < 3 ? null : lean <= -1 ? "settlement" : lean >= 1 ? "court" : "mixed";
  const area = areaId ? c.areas[areaId] : null;
  const route = routeKey ? c.routes[routeKey] : null;

  const choose = (qid, option) =>
    setPicked((prev) => ({ ...prev, [qid]: prev[qid] && prev[qid].id === option.id ? undefined : option }));

  const sheets = Math.min(answered, 3);

  return (
    <div className="bal">
      <svg className="bal__svg" viewBox="0 0 560 340" role="img" aria-label={c.title}>
        <path className="bal__base" d="M212 306 H348" />
        <path className="bal__stand" d={`M${PIVOT.x} 306 V${PIVOT.y}`} />

        {Array.from({ length: 6 }).map((_, i) => {
          const a = -30 + i * 12;
          const on = idx === i;
          const p1 = tick(a, on ? R_IN - 10 : R_IN);
          const p2 = tick(a, on ? R_OUT + 8 : R_OUT);
          return (
            <line
              key={i}
              className={on ? "bal__tick is-on" : "bal__tick"}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
            />
          );
        })}

        <g className="bal__beam" style={{ transform: `rotate(${angle}deg)`, transformOrigin: `${PIVOT.x}px ${PIVOT.y}px` }}>
          <rect className="bal__rod" x="96" y={PIVOT.y - 5} width="368" height="9" rx="2" />
          <rect className="bal__needle" x={PIVOT.x - 3} y={PIVOT.y - 108} width="6" height="104" />
          <path className="bal__pan" d={`M${PIVOT.x - 34} ${PIVOT.y + 12} h68 l-9 30 h-50 z`} />
          {Array.from({ length: sheets }).map((_, i) => (
            <rect
              key={i}
              className="bal__sheet"
              x={PIVOT.x - 26 + i * 2}
              y={PIVOT.y + 14 + i * 7}
              width="52"
              height="9"
              rx="1"
            />
          ))}
        </g>

        <circle className="bal__pivot" cx={PIVOT.x} cy={PIVOT.y} r="7" />
      </svg>

      <div className="bal__qs">
        {c.questions.map((q) => (
          <div key={q.id} className="bal__q">
            <p className="bal__prompt">{q.prompt}</p>
            <div className="bal__opts">
              {q.options.map((o) => {
                const on = picked[q.id] && picked[q.id].id === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    className={on ? "opt is-on" : "opt"}
                    aria-pressed={Boolean(on)}
                    onClick={() => choose(q.id, o)}
                  >
                    <span className="opt__label">{o.label}</span>
                    <span className="opt__note">{o.note}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="bal__result">
        {area && route ? (
          <>
            <p className="bal__eyebrow">{c.resultTitle}</p>
            <p className="bal__area">{area.name}</p>
            <p className="bal__route">{route.name}</p>
            <p className="bal__route-text">{route.text}</p>
            <dl className="bal__facts">
              <div>
                <dt>{c.timeLabel}</dt>
                <dd>{area.time}</dd>
              </div>
              <div>
                <dt>{c.firstStepLabel}</dt>
                <dd>{route.first}</dd>
              </div>
            </dl>
            <p className="bal__docs-label">{c.docsLabel}</p>
            <ul className="bal__docs">
              {area.docs.map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
            <Link to="/contact" className="btn">{c.cta.replace("{area}", area.name)}</Link>
            <button type="button" className="bal__reset" onClick={() => setPicked({})}>{c.reset}</button>
          </>
        ) : (
          <p className="bal__idle">{c.hint}</p>
        )}
      </div>
    </div>
  );
}

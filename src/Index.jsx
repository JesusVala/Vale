import { HERO, ABOUT, CV, SKILLS, SKILLS_TITLE, CERTS_INTRO, CONTACT } from "./content.js";

const Block = ({ title, rows }) => (
  <div><h3>{title}</h3><ol>
    {rows.map(([t, b, p]) => <li key={t + b}><time>{t}</time><div><b>{b}</b><p>{p}</p></div></li>)}
  </ol></div>
);

export default function Index({ go }) {
  return (
    <>
      <section className="hero"><div className="wrap">
        <h1 aria-label={`${HERO.line1} ${HERO.line2}`}>
          <span className="a enter" data-drag>{HERO.line1}</span>
          <span className="b enter" data-drag style={{ "--r": "-2deg" }}>{HERO.line2}</span>
        </h1>
        <div className="ctas">
          <a className="cta enter" href="#statement" onClick={e => { e.preventDefault(); go("index", "statement"); }}>INTRO</a>
        </div>
        {HERO.notes.map(([text, tone, r], i) => (
          <p key={text} className={`stick n${i + 1} ${tone} enter`} data-drag
             style={{ "--r": r + "deg", animationDelay: .3 + i * .1 + "s" }}>{text}</p>
        ))}
        <p className="mono hint enter">+ Arrastra para mover</p>
      </div></section>
      <div className="wrap">
        <section className="page reveal" id="statement">
          <p className="mono">01 — Acerca de mí</p>
          <h2>{ABOUT.title}</h2>
          <p className="statement">{ABOUT.lead}</p>
          <div className="cols">{ABOUT.cols.map(t => <p key={t}>{t}</p>)}</div>
        </section>
        <section className="page reveal" id="cv">
          <p className="mono">02 — Currículum</p>
          <h2>Mi trayectoria.</h2>
          <div className="cv">
            {CV.map(b => <Block key={b.title} {...b} />)}
            <div><h3>{SKILLS_TITLE}</h3><ul className="tags">{SKILLS.map(s => <li key={s}>{s}</li>)}</ul></div>
          </div>
        </section>
        <section className="page reveal" id="works">
          <p className="mono">03 — Certificaciones</p>
          <h2>Siempre aprendiendo.</h2>
          <p className="lead">{CERTS_INTRO}</p>
          <a className="btn" href="#" onClick={e => { e.preventDefault(); go("photos"); }}>Certificaciones</a>
        </section>
        <section className="page reveal" id="contact">
          <p className="mono">04 — Contacto</p>
          <h2>{CONTACT.title}</h2>
          <p>{CONTACT.text}</p>
          <a className="btn" href={CONTACT.href} target="_blank" rel="noopener noreferrer">{CONTACT.button}</a>
        </section>
      </div>
    </>
  );
}

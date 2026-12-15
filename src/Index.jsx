const EXH = [
  ["2025", "Small Weather", "Solo show, Galería Calma, Madrid"],
  ["2024", "Residency, Casa Azul", "Six weeks, Oaxaca — printmaking and gouache"],
  ["2023", "Paper Hearts", "Group show, Espacio Brisa, Lisbon"],
];
const EXP = [
  ["2022 — now", "Independent artist", "Commissions, editions and editorial illustration."],
  ["2020 — 2022", "Assistant printmaker, Taller Rojo", "Etching, linocut and riso production for 12 artists."],
];
const EDU = [["2016 — 2020", "BA Fine Arts", "Universidad Complutense de Madrid"]];
const AWARDS = [["2024", "Premio Joven Estampa", "Honourable mention"]];
const SKILLS = ["Oil", "Gouache", "Linocut", "Risograph", "Monotype", "Illustration", "Teaching"];
const WORKS = [
  ["I", "Small Weather", "Finished works", "Finished Works"],
  ["II", "Inside the studio", "Process", "Studio Process"],
  ["III", "On the wall", "Exhibitions", "Exhibitions"],
  ["IV", "The whole archive", "All photos", "All"],
];

const Block = ({ title, rows }) => (
  <div><h3>{title}</h3><ol>
    {rows.map(([t, b, p]) => <li key={b}><time>{t}</time><div><b>{b}</b><p>{p}</p></div></li>)}
  </ol></div>
);

export default function Index({ go }) {
  return (
    <>
      <section className="hero"><div className="wrap">
        <h1 aria-label="Small worlds">
          <span className="a enter" data-drag>Small</span>
          <span className="b enter" data-drag style={{ "--r": "-2deg" }}>worlds</span>
        </h1>
        <a className="cta enter" href="#works" onClick={e => { e.preventDefault(); go("index", "works"); }}>VIEW WORK</a>
        <p className="stick enter" data-drag style={{ "--r": "5deg" }}>new prints<br />every spring ✿</p>
        <p className="mono hint enter">+ Drag to move</p>
      </div></section>
      <div className="wrap">
        <section className="page reveal" id="statement">
          <p className="mono">01 — Artist statement</p>
          <h2>A practice of keeping.</h2>
          <p className="statement">I paint what people hold onto: a chipped cup, a gloomy afternoon, a heart drawn on a wall.</p>
          <div className="cols">
            <p>My work moves between oil painting, gouache and small-edition printmaking. I start from a colour — usually a soft, slightly impossible blue — and let a character find its way into it.</p>
            <p>Each piece is treated like a page in a book: quiet on its own, better in sequence. Since 2021 I've shown in Madrid, Lisbon and Oaxaca, and I teach monotype workshops each autumn.</p>
          </div>
        </section>
        <section className="page reveal" id="cv">
          <p className="mono">02 — Resume</p>
          <h2>Curriculum, in short.</h2>
          <div className="cv">
            <Block title="Exhibitions & residencies" rows={EXH} />
            <Block title="Experience" rows={EXP} />
            <Block title="Education" rows={EDU} />
            <Block title="Awards" rows={AWARDS} />
            <div><h3>Skills</h3><ul className="tags">{SKILLS.map(s => <li key={s}>{s}</li>)}</ul></div>
          </div>
        </section>
        <section className="page reveal" id="works">
          <p className="mono">03 — Selected works</p>
          <h2>Chapters.</h2>
          <ul className="works">
            {WORKS.map(([n, t, e, f]) => (
              <li key={n}><a href="#" onClick={ev => { ev.preventDefault(); go("photos", null, f); }}>
                <span className="mono">{n}</span><strong>{t}</strong><em>{e} ↗</em>
              </a></li>
            ))}
          </ul>
        </section>
        <section className="page reveal" id="contact">
          <p className="mono">04 — Contact</p>
          <h2>Book a project.</h2>
          <p>Commissions, editions, workshops, murals. I reply within a week.</p>
          <a className="btn" href="mailto:hello@vale.example">Write to Vale</a>
        </section>
      </div>
    </>
  );
}

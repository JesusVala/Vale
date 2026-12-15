import { LINKS_MORE } from "./content.js";

// AVATAR SLOT: replace public/avantar.jpeg or change AVATAR.
export const AVATAR = "/avantar.jpeg";

const LINKS = [
  // 4th value: true = visible only on desktop (the phone menu keeps just Intro and Certificaciones)
  ["Intro", "index", null],
  ["Certificaciones", "photos", null],
  ["Experiencia", "index", "cv", true],
  ["Certificaciones", "index", "works", true],
  ["Contacto", "index", "contact", true],
];

export default function Sidebar({ view, go }) {
  return (
    <aside className="side">
      <a href="#" onClick={e => { e.preventDefault(); go("index"); }} aria-label="Inicio">
        <img className="me" src={AVATAR} alt="Personaje de Vale: una forma blanca con un mechón curvo y un pequeño corazón terracota" />
      </a>
      <p className="bio">Hola, soy Valeria, psicóloga recién egresada. Me gusta trabajar con niñas, niños y adolescentes. Tengo especial interés en la inclusión y en la creación de espacios que reconozcan la diversidad y promuevan el desarrollo integral.</p>
      <nav aria-label="Principal">
        <ul>
          {LINKS.map(([label, v, id, desk]) => (
            <li key={v + id} className={desk ? "desk-only" : undefined}>
              <a href="#" aria-current={!id && v === view ? "page" : undefined}
                 onClick={e => { e.preventDefault(); go(v, id); }}>
                <span>{label}</span><span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <ul className="more">
        {LINKS_MORE.map(([l, href]) => <li key={l}><a href={href} target="_blank" rel="noopener noreferrer">{l}</a></li>)}
      </ul>
    </aside>
  );
}

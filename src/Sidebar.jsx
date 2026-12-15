// AVATAR SLOT: replace public/avantar.jpeg or change AVATAR.
export const AVATAR = "/avantar.jpeg";

const LINKS = [
  ["Index / Artist & CV", "index", null],
  ["Photo Archive", "photos", null],
  ["Works", "index", "works"],
  ["Exhibitions", "index", "cv"],
  ["Book a project", "index", "contact"],
];

export default function Sidebar({ view, go }) {
  return (
    <aside className="side">
      <a href="#" onClick={e => { e.preventDefault(); go("index"); }} aria-label="Home">
        <img className="me" src={AVATAR} alt="Vale's character: a white blob with a curved tuft and a small terracotta heart" />
      </a>
      <p className="bio">Hi, I'm Vale — a painter and printmaker in Madrid. I make small, warm pictures about weather, tenderness and the objects we keep.</p>
      <nav aria-label="Main">
        <ul>
          {LINKS.map(([label, v, id]) => (
            <li key={label}>
              <a href="#" aria-current={!id && v === view ? "page" : undefined}
                 onClick={e => { e.preventDefault(); go(v, id); }}>
                <span>{label}</span><span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <ul className="more">
        {["Instagram", "TikTok", "Newsletter", "CV (PDF)"].map(l => <li key={l}><a href="#">{l}</a></li>)}
      </ul>
    </aside>
  );
}

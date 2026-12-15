import { useRef, useState } from "react";

// Placeholder photos: picsum, seeded so they stay stable. Swap `s` for real image URLs.
const P = [
  ["Studio Process", "Blocking in the blues", "Day 3, still wet.", "ink1"],
  ["Finished Works", "Small Weather, no. 4", "Oil on linen, 2025", "weather"],
  ["Exhibitions", "Opening night", "Galería Calma, Madrid", "opening"],
  ["Studio Process", "Palette after a long week", "", "palette"],
  ["Finished Works", "Heart on a Wire", "Gouache on paper", "heart"],
  ["Studio Process", "Test prints, drying", "Linocut, 3 colours", "print"],
  ["Exhibitions", "Hanging the show", "", "hang"],
  ["Finished Works", "Tuft", "Risograph edition of 40", "tuft"],
  ["Studio Process", "Window light, 4pm", "", "window"],
  ["Exhibitions", "Residency wall, week 6", "Casa Azul, Oaxaca", "wall"],
  ["Finished Works", "Blush Hour", "Acrylic on panel", "blush"],
  ["Studio Process", "Sketchbook spread", "", "sketch"],
];
const NOTES = [["Studio Process", "psst: the good light is only 3–5pm"], ["Exhibitions", "come say hi at the next opening ♥"]];
const CATS = ["All", "Studio Process", "Finished Works", "Exhibitions"];

// Photos with sticky notes spliced in; tilt is deterministic (-5..+5deg).
const items = P.map(([c, t, n, s], i) => ({ photo: true, i, c, t, n, s, r: ((i * 37) % 11) - 5 }));
NOTES.forEach(([c, t], i) => items.splice(3 + i * 5, 0, { c, t, r: i ? 3 : -4, blush: !!i }));

export default function Photos({ filter, setFilter }) {
  const board = useRef();
  const [open, setOpen] = useState(null);
  const dlg = useRef();
  const show = k => { setOpen(k); dlg.current.showModal(); };
  const reset = () => board.current.querySelectorAll("[data-drag]").forEach(n => { n.style.removeProperty("--x"); n.style.removeProperty("--y"); });
  const photo = open != null ? P[open] : null;

  return (
    <div className="wrap">
      <header className="top enter">
        <p className="mono">Photo archive</p>
        <h1>The pinboard.</h1>
        <div className="bar" role="group" aria-label="Filter photos">
          {CATS.map(c => <button key={c} aria-pressed={c === filter} onClick={() => setFilter(c)}>{c}</button>)}
          <button className="reset" type="button" onClick={reset}>Reset layout</button>
        </div>
      </header>
      <div className="board" ref={board}>
        {items.map((it, k) => {
          const hidden = filter !== "All" && it.c !== filter;
          return it.photo ? (
            <figure key={k} hidden={hidden} data-drag className={"polaroid" + (it.i % 3 ? "" : " tape")} style={{ "--r": it.r + "deg", "--i": k }}>
              <button type="button" className="ph-wrap" aria-label={`Open ${it.t}`} onClick={() => show(it.i)}>
                <img className="ph" loading="lazy" src={`https://picsum.photos/seed/${it.s}/600/750`} alt="" />
              </button>
              <figcaption>{it.t}</figcaption>
            </figure>
          ) : (
            <p key={k} hidden={hidden} data-drag className={"note" + (it.blush ? " blush" : "")} style={{ "--r": it.r + "deg", "--i": k }}>{it.t}</p>
          );
        })}
      </div>
      <dialog ref={dlg} aria-label="Photo detail" onClick={e => { if (e.target === dlg.current || e.target.closest("button")) dlg.current.close(); }}>
        <button type="button" aria-label="Close">✕</button>
        {photo && <>
          <img src={`https://picsum.photos/seed/${photo[3]}/1000/1250`} alt={photo[1]} />
          <p>{photo[1]}</p>
          <div className="mono">{[photo[0], photo[2]].filter(Boolean).join(" · ")}</div>
        </>}
      </dialog>
    </div>
  );
}

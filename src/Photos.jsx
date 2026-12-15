import { useRef, useState } from "react";
import { PHOTOS, NOTES, photoSrc } from "./content.js";

// Photos with sticky notes spliced in; tilt is deterministic (-5..+5deg). Edit the data in content.js.
const items = PHOTOS.map((p, i) => ({ photo: true, i, ...p, r: ((i * 37) % 11) - 5 }));
NOTES.forEach((text, i) => items.splice(3 + i * 5, 0, { text, r: i ? 3 : -4, blush: !!i }));

export default function Photos() {
  const board = useRef();
  const [open, setOpen] = useState(null);
  const dlg = useRef();
  const show = k => { setOpen(k); dlg.current.showModal(); };
  const reset = () => board.current.querySelectorAll("[data-drag]").forEach(n => { n.style.removeProperty("--x"); n.style.removeProperty("--y"); });
  const photo = open != null ? PHOTOS[open] : null;

  return (
    <div className="wrap">
      <header className="top enter">
        <p className="mono">Archivo</p>
        <h1>Certificaciones.</h1>
        <div className="bar">
          <button className="reset" type="button" onClick={reset}>Restablecer</button>
        </div>
      </header>
      <div className="board" ref={board}>
        {items.map((it, k) => {
          return it.photo ? (
            <figure key={k} data-drag className={"polaroid" + (it.i % 3 ? "" : " tape")} style={{ "--r": it.r + "deg", "--i": k }}>
              <button type="button" className="ph-wrap" aria-label={`Abrir ${it.title}`} onClick={() => show(it.i)}>
                <img className="ph" loading="lazy" src={photoSrc(it, 600, 750)} alt="" />
              </button>
              <figcaption>{it.title}</figcaption>
            </figure>
          ) : (
            <p key={k} data-drag className={"note" + (it.blush ? " blush" : "")} style={{ "--r": it.r + "deg", "--i": k }}>{it.text}</p>
          );
        })}
      </div>
      <dialog ref={dlg} aria-label="Detalle de la certificación" onClick={e => { if (e.target === dlg.current || e.target.closest("button")) dlg.current.close(); }}>
        <button type="button" aria-label="Cerrar">✕</button>
        {photo && <>
          <img src={photoSrc(photo, 1000, 1250)} alt={photo.title} />
          <p>{photo.title}</p>
          <div className="mono">{[photo.kind, photo.detail].filter(Boolean).join(" · ")}</div>
        </>}
      </dialog>
    </div>
  );
}

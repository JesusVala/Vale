import { useEffect, useState } from "react";

const FULL = "psicóloga · enfoque educativo · niñez y adolescencia";

// Types the tagline in ~1s then fades. Once per session; Omitir + 2.5s fallback so nobody gets stuck.
export default function Splash() {
  const [text, setText] = useState(FULL.slice(0, 3));
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(!!sessionStorage.getItem("seen"));

  const hide = () => {
    sessionStorage.setItem("seen", "1");
    document.documentElement.classList.add("seen"); // releases the hero entrance
    setText(FULL);
    setOut(true);
    setTimeout(() => setGone(true), 450);
  };

  useEffect(() => {
    if (gone) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const DUR = reduced ? 0 : 1000;
    const t0 = performance.now();
    let raf, end;
    const fallback = setTimeout(hide, 2500);
    const tick = now => {
      const p = DUR ? Math.min(1, (now - t0) / DUR) : 1;
      setText(FULL.slice(0, 3 + Math.floor((FULL.length - 3) * p)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else end = setTimeout(hide, reduced ? 200 : 350);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); clearTimeout(end); clearTimeout(fallback); };
  }, []); // eslint-disable-line

  if (gone) return null;
  return (
    <div className={"splash" + (out ? " out" : "")} role="status" aria-label="Cargando">
      <img src="/avantar.jpeg" alt="" />
      <h1>Vale Ponce</h1>
      <p className="type">{text}</p>
      <button type="button" onClick={hide}>Omitir ↗</button>
    </div>
  );
}

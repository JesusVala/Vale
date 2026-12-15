import { useEffect, useState } from "react";
import Splash from "./Splash.jsx";
import Sidebar from "./Sidebar.jsx";
import Index from "./Index.jsx";
import Photos from "./Photos.jsx";

// Drag anything with [data-drag] (touch-action: pan-y keeps vertical scrolling alive).
let moved = false;
function onPointerDown(e) {
  const n = e.target.closest("[data-drag]");
  if (!n || e.button) return;
  const sx = e.clientX, sy = e.clientY;
  const bx = parseFloat(n.style.getPropertyValue("--x")) || 0, by = parseFloat(n.style.getPropertyValue("--y")) || 0;
  moved = false;
  const move = ev => {
    const dx = ev.clientX - sx, dy = ev.clientY - sy;
    if (!moved && Math.hypot(dx, dy) < 5) return;
    if (!moved) { moved = true; n.classList.add("dragging"); }
    n.style.setProperty("--x", bx + dx + "px"); n.style.setProperty("--y", by + dy + "px");
  };
  const up = () => {
    n.classList.remove("dragging");
    removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up);
  };
  addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up);
}
// A drag must not count as a click (e.g. opening the lightbox).
const swallowClick = e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } };

export default function App() {
  const [view, setView] = useState("index");
  const [filter, setFilter] = useState("All");
  const [target, setTarget] = useState(null);

  // go(view, sectionId?, photoFilter?)
  const go = (v, id = null, f) => {
    if (f) setFilter(f);
    setView(v);
    setTarget(id);
  };

  useEffect(() => {
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("click", swallowClick, true);
    return () => { document.removeEventListener("pointerdown", onPointerDown); document.removeEventListener("click", swallowClick, true); };
  }, []);

  useEffect(() => {
    const el = target && document.getElementById(target);
    el ? el.scrollIntoView() : scrollTo(0, 0);
  }, [view, target]);

  // Scroll-reveal: fade/rise each .reveal once as it enters the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(n => io.observe(n));
    return () => io.disconnect();
  }, [view]);

  return (
    <>
      <Splash />
      <Sidebar view={view} go={go} />
      <main className="canvas" key={view}>
        {view === "index" ? <Index go={go} /> : <Photos filter={filter} setFilter={setFilter} />}
      </main>
    </>
  );
}

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Icon } from "./Art";
import { gallery } from "../data/site";

const Photo = ({ g }) => g.src ? <img src={g.src} alt={g.title} /> : <div className="ph-photo"><Icon id="i-flower" /><span>{g.title}</span></div>;

export default function Gallery() {
  const types = ["সব", ...new Set(gallery.map((g) => g.type))];
  const [type, setType] = useState("সব");
  const [at, setAt] = useState(null); // open photo number
  const shown = gallery.filter((g) => type === "সব" || g.type === type);
  const n = shown.length;
  const move = (d) => setAt((i) => (i + d + n) % n);

  useEffect(() => {
    const key = (e) => {
      if (at === null) return;
      if (e.key === "Escape") setAt(null);
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  return (
    <section className="section section--charcoal" id="gallery">
      <div className="container">
        <div className="section-head reveal"><span className="eyebrow">স্মৃতির পাতা</span><h2>গ্যালারি</h2></div>
        <div className="gallery-filters">
          {types.map((t) => <button key={t} className={"filter-btn" + (t === type ? " active" : "")} onClick={() => setType(t)}>{t}</button>)}
        </div>
        <div className="gallery-grid">
          {shown.map((g, i) => (
            <motion.div layout key={g.title} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className={"gallery-item" + (i === 0 ? " span-tall" : i === 2 ? " span-wide" : "")}
              role="button" tabIndex={0} onClick={() => setAt(i)} onKeyDown={(e) => e.key === "Enter" && setAt(i)}>
              <Photo g={g} />
              <div className="g-overlay"><span>{g.title}</span></div>
            </motion.div>
          ))}
        </div>
      </div>
      {at !== null && (
        <div className="lightbox open" role="dialog" aria-modal="true">
          <div className="lightbox-box">
            <button className="lightbox-close" aria-label="বন্ধ করুন" onClick={() => setAt(null)}><Icon id="i-close" /></button>
            <button className="lightbox-prev" aria-label="আগের ছবি" onClick={() => move(-1)}><Icon id="i-chev-left" /></button>
            <button className="lightbox-next" aria-label="পরের ছবি" onClick={() => move(1)}><Icon id="i-chev-right" /></button>
            <Photo g={shown[at]} />
            <p className="lightbox-caption">{shown[at].title}</p>
          </div>
        </div>
      )}
    </section>
  );
}

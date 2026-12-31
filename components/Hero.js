import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { hero } from "../data/site";

const up = (d) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d } });

// Falling petals
function Petals() {
  const [petals, setPetals] = useState([]);
  useEffect(() => {
    setPetals(Array.from({ length: window.innerWidth < 640 ? 10 : 20 }, () => {
      const size = 8 + Math.random() * 10;
      return { left: Math.random() * 100 + "%", width: size, height: size,
        animationDuration: 10 + Math.random() * 10 + "s", animationDelay: -Math.random() * 20 + "s",
        background: Math.random() > 0.5 ? "var(--saffron)" : "var(--gold-soft)" };
    }));
  }, []);
  return <div className="hero-petals" aria-hidden="true">{petals.map((p, i) => <span key={i} className="petal" style={p} />)}</div>;
}

export default function Hero() {
  return (
    <section id="home" className={"hero" + (hero.imageSide === "right" ? " flip" : "")}>
      <Petals />
      <div className="hero-inner">
        <motion.div className="hero-pic" {...up(0)}>
          <div className="pradip pradip-left" aria-hidden="true"><span /></div>
          <div className="pradip pradip-right" aria-hidden="true"><span /></div>
          <div className="temple-frame">
            <div className="temple-crown" aria-hidden="true" />
            <div className="temple-image">
              <img className="temple-slide temple-slide-a" src="/images/home1.jpg" alt="মা জগদ্ধাত্রী" style={{ objectFit: hero.imageFit }} />
              <img className="temple-slide temple-slide-b" src="/images/home2.jpg" alt="" style={{ objectFit: hero.imageFit }} />
            </div>
          </div>
        </motion.div>
        <div>
          <motion.span className="eyebrow" {...up(0.2)}>জগদ্ধাত্রী পুজো ২০২৬</motion.span>
          <motion.h1 {...up(0.35)}>{hero.title[0]}<br />{hero.title[1]}</motion.h1>
          <motion.p className="tagline" {...up(0.5)}>“{hero.tagline}”</motion.p>
          <motion.address {...up(0.65)}>{hero.address}</motion.address>
          <motion.div className="hero-buttons" {...up(0.8)}>
            <a href="#gallery" className="btn btn-primary">গ্যালারি দেখুন</a>
            <a href="#about" className="btn btn-ghost">আমাদের সম্পর্কে</a>
          </motion.div>
        </div>
      </div>
      <a href="#about" className="scroll-cue"><span>নিচে স্ক্রল করুন</span>
        <svg style={{ rotate: "180deg" }}><use href="#i-arrow-up" /></svg></a>
    </section>
  );
}

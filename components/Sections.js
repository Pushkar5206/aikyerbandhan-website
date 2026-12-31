import { useRef, useEffect, useState } from "react";
import { animate, useInView } from "motion/react";
import { about, members, journey, stats } from "../data/site";

function Head({ eyebrow, title }) {
  return <div className="section-head reveal"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>;
}

function Counter({ to, label }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (seen) return animate(0, to, { duration: 1.3, onUpdate: (v) => setN(Math.round(v)) }).stop;
  }, [seen, to]);
  return <div className="stat" ref={ref}><h3 className="stat-number">{n}+</h3><p>{label}</p></div>;
}

export function About() {
  return (
    <section className="section section--ivory" id="about">
      {["tl", "br"].map((c) => <svg key={c} className={"about-corner " + c} viewBox="0 0 120 120"><use href="#motif-lotus" /></svg>)}
      <div className="container about-grid">
        <div className="about-text reveal">
          <span className="eyebrow">পরিচিতি</span>
          <h2>আমাদের সম্পর্কে</h2>
          {about.map((p) => <p key={p}>{p}</p>)}
          <div className="stats-row">{stats.map(([n, l]) => <Counter key={l} to={n} label={l} />)}</div>
        </div>
        <div className="about-visual reveal">
          <img className="about-logo-image" src="/images/logo-transparent.png" alt="ঐক্যের বন্ধন লোগো" />
        </div>
      </div>
    </section>
  );
}

export function Members() {
  return (
    <section className="section section--ivory" id="committee">
      <div className="container">
        <Head eyebrow="কমিটি" title="আমাদের সদস্যবৃন্দ" />
        <div className="committee-grid reveal-stagger reveal">
          {members.map((m, i) => (
            <div className="member-card" key={m.name} style={{ "--i": i % 5 }}>
              <div className="member-avatar">{m.photo ? <img src={m.photo} alt={m.name} /> : [...m.name][0]}</div>
              <h3>{m.name}</h3><span className="member-role">{m.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section className="section section--dark" id="journey">
      <div className="container">
        <Head eyebrow="আমাদের ইতিহাস" title="আমাদের পথচলা" />
        <div className="timeline reveal">
          {journey.map((j, i) => (
            <div key={j.year} className={"timeline-item" + (i === journey.length - 1 ? " current" : "")}>
              <span className="timeline-dot" />
              <span className="timeline-year">{j.year}</span>
              <p>{j.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

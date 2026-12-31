import { useState, useEffect } from "react";
import { Icon } from "./Art";
import Logo from "./Logo";

const links = [["home","হোম"],["about","আমাদের সম্পর্কে"],["committee","সদস্যবৃন্দ"],["journey","পথচলা"],["gallery","গ্যালারি"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 60);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <>
      <header className={"site-header" + (scrolled ? " scrolled" : "")}>
        <div className="container nav-inner">
          <a href="#home" className="brand">
            <Logo />
            <span className="brand-name">ঐক্যের বন্ধন জগদ্ধাত্রী পুজো কমিটি<small>Aikyer Bandhan Sarbojonin Jagaddhatri Puja</small></span>
          </a>
          <button className="hamburger" aria-label="মেনু" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg className="icon-menu"><use href="#i-menu" /></svg>
            <svg className="icon-close"><use href="#i-close" /></svg>
          </button>
          <nav className={"nav-links" + (open ? " open" : "")}>
            {links.map(([id, t]) => <a key={id} href={"#" + id} className={id === "gallery" ? "nav-cta" : ""} onClick={() => setOpen(false)}>{t}</a>)}
          </nav>
        </div>
      </header>
      <button className={"back-to-top" + (scrolled ? " show" : "")} aria-label="উপরে যান" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <Icon id="i-arrow-up" />
      </button>
    </>
  );
}

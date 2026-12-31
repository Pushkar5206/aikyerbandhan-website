import { hero, social } from "../data/site";
import { Icon } from "./Art";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container" style={{ textAlign: "center", paddingBlock: "2rem" }}>
        <div style={{ width: "max-content", margin: "auto" }}><Logo /></div>
        <p className="brand-name">{hero.title.join(" ")}</p>
        <p>“{hero.tagline}”</p>
        <p>{hero.address}</p>
        <div className="footer-social">
          {social.map((s) => <a key={s.label} href={s.url} aria-label={s.label} title={s.label} target="_blank" rel="noopener noreferrer"><Icon id={s.icon} /></a>)}
        </div>
        <p className="footer-bottom">© 2026 {hero.english}</p>
      </div>
    </footer>
  );
}

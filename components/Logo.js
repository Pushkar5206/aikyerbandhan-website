import { logo } from "../data/site";

// The path is set in data/site.js
export default function Logo() {
  return <div className="logo-mark">{logo ? <img src={logo} alt="ঐক্যের বন্ধন" /> : "জ"}</div>;
}

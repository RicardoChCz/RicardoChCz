import { email, links } from "../content.js";

export default function Footer() {
  return (
    <footer id="contact" className="band contact">
      <div className="wrap">
        <h2>Contact</h2>
        <a className="email" href={`mailto:${email}`}>{email}</a>
        <ul>
          {links.map((l) => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

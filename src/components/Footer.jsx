import { Link } from "react-router-dom";
import { Instagram, Facebook } from "lucide-react";
import { brand, navLinks } from "../data";
import { social, socialFallback } from "../social";

const socials = [
  { key: "instagram", label: "Instagram", Icon: Instagram },
  { key: "facebook", label: "Facebook", Icon: Facebook }
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <img src="/logo.jpeg" alt="Kore Fitness Club" width="90" height="82" className="footer-logo" />
          <p className="muted">A female-only fitness space by {brand.founder}.</p>
          <div className="social" aria-label="Follow Kore Fitness Club">
            {socials.map(({ key, label, Icon }) => (
              <a
                key={key}
                href={social[key] || socialFallback[key]}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label={`Kore Fitness Club on ${label}`}
                title={label}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4>Quick Links</h4>
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to}>{l.label}</Link>
          ))}
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`tel:${brand.phone.replace(/\s/g, "")}`}>{brand.phone}</a>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
          <span>{brand.address}</span>
          <span>{brand.hours}</span>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Kore Fitness Club. All rights reserved.</div>
    </footer>
  );
}

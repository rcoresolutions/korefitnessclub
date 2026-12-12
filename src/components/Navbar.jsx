import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={close}>
          <img src="/logo.jpeg" alt="Kore Fitness Club" width="62" height="57" />
          <span className="brand-text">
            {/* <strong>KORE FITNESS CLUB</strong>
            <small>BY MRS TAJAMMUL</small> */}
          </span>
        </Link>
        <button className="menu-btn" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={close}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/contact" className="btn btn-solid nav-cta" onClick={close}>Join Now</Link>
      </div>
    </header>
  );
}

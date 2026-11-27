import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";

const links = [
  ["About us", "#about"],
  ["Services", "#services"],
  ["Vastu solutions", "#solutions"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="site-header">
      <div className="topline">
        <div className="container topline-inner">
          <span>Traditional wisdom. Thoughtful guidance.</span>
          <a href="tel:+919505370470">
            <Phone size={13} aria-hidden="true" />
            +91 9505370470
          </a>
        </div>
      </div>
      <nav className="container navbar" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Sudharshana Vastu home">
          <span className="brand-mark" aria-hidden="true">ॐ</span>
          <span className="brand-copy">
            <strong>Sudharshana</strong>
            <small>Vastu Jhotishyalayam</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="primary-links"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div id="primary-links" className={`nav-links${isOpen ? " is-open" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          {links.map(([label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="button button-small nav-book" href="#booking" onClick={closeMenu}>
            Book consultation
          </a>
        </div>
      </nav>
    </header>
  );
}

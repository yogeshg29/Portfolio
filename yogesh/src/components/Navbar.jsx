import { useState, useEffect } from 'react';
import './Navbar.css';
 
const NAV_LINKS = [
  { label: 'About',    href: '#hero' },
  { label: 'Skills',   href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact' },
];
 
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
 
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
 
  const handleLinkClick = () => setMenuOpen(false);
 
  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#hero" className="navbar__logo">
          YG<span className="navbar__logo-dot">.</span>
        </a>
 
        <nav className={`navbar__links${menuOpen ? ' navbar__links--open' : ''}`}>
          {NAV_LINKS.map(link => (
            <a key={link.label} href={link.href} className="navbar__link" onClick={handleLinkClick}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary navbar__cta" onClick={handleLinkClick}>
            Hire Me
          </a>
        </nav>
 
        <button
          className={`navbar__burger${menuOpen ? ' navbar__burger--open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Verticals', hash: 'verticals' },
  { label: 'Traffic Sources', hash: 'traffic' },
  { label: 'Partners', hash: 'partners' },
  { label: 'Why Us', hash: 'why-us' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobOpen, setMobOpen] = useState(false);
  const location = useLocation();
  const isContact = location.pathname === '/contact';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 55);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobOpen ? 'hidden' : '';
  }, [mobOpen]);

  const homeHref = (hash) => (isContact ? `/#${hash}` : `#${hash}`);

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
        <div className="container">
          <div className="nav-inner">
            <Link to="/" className="logo">
              <div className="logo-mark">RM</div>
              <div className="logo-name">Rhine <span>Media</span></div>
            </Link>

            <ul className="nav-links">
              {navLinks.map((l) => (
                <li key={l.hash}>
                  <a href={homeHref(l.hash)}>{l.label}</a>
                </li>
              ))}
              <li>
                <Link to="/contact" style={isContact ? { color: 'var(--gold-lt)' } : undefined}>
                  Contact
                </Link>
              </li>
            </ul>

            <div className="nav-right">
              {isContact ? (
                <>
                  <Link to="/" className="btn btn-ghost">Back to Home</Link>
                  <a href="#contact-form" className="btn btn-primary">Send Message</a>
                </>
              ) : (
                <>
                  <Link to="/contact" className="btn btn-ghost">Get in Touch</Link>
                  <Link to="/contact" className="btn btn-primary">Start Cooperation</Link>
                </>
              )}
              <button className="ham" id="ham" aria-label="Open menu" onClick={() => setMobOpen(true)}>
                <span></span><span></span><span></span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className={`mob-menu${mobOpen ? ' open' : ''}`} id="mobMenu">
        <span className="mob-close" id="mobClose" onClick={() => setMobOpen(false)}>✕</span>
        {isContact ? (
          <>
            {navLinks.map((l) => (
              <a key={l.hash} href={`/#${l.hash}`} className="mob-link" onClick={() => setMobOpen(false)}>
                {l.label}
              </a>
            ))}
            <Link to="/contact" className="mob-link" onClick={() => setMobOpen(false)}>Contact</Link>
            <a href="#contact-form" className="btn btn-primary" style={{ marginTop: 14 }} onClick={() => setMobOpen(false)}>
              Send Message
            </a>
          </>
        ) : (
          <>
            {navLinks.map((l) => (
              <a key={l.hash} href={`#${l.hash}`} className="mob-link" onClick={() => setMobOpen(false)}>
                {l.label}
              </a>
            ))}
            <Link to="/contact" className="mob-link" onClick={() => setMobOpen(false)}>Contact</Link>
            <Link to="/contact" className="btn btn-primary" style={{ marginTop: 14 }} onClick={() => setMobOpen(false)}>
              Start Cooperation
            </Link>
          </>
        )}
      </div>
    </>
  );
}

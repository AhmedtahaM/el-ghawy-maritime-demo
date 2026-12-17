import { useEffect, useRef, useState } from 'react';
import { LINKS, NAV_LINKS } from '../data/site.js';
import logo from '../assets/logo.jpg';

// Same breakpoint as the original script: below 900px the menu sits behind the toggle.
const MOBILE_QUERY = '(max-width: 899px)';

// 2. Navbar (sticky, white). The logo is shown on white because it has a white background.
export default function Navbar() {
  const toggleRef = useRef(null);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);
  const [open, setOpen] = useState(false);

  // Track the viewport: on resize, reset the menu so desktop always shows it.
  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    const onChange = () => {
      setIsMobile(query.matches);
      setOpen(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // Escape closes the open mobile menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) {
      return undefined;
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // Choosing a link inside the mobile menu closes it.
  const handleMenuClick = (event) => {
    if (event.target.closest('a') && isMobile) {
      setOpen(false);
    }
  };

  return (
    <header className="site-header" id="top">
      <div className="container nav">
        <a className="brand" href="#home" aria-label="EL GHAWY MARITIME, back to top">
          <img className="brand__logo" src={logo} width="420" height="376" alt="EL GHAWY MARITIME logo" />
        </a>

        <button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="nav-toggle__bar" aria-hidden="true"></span>
          <span className="nav-toggle__bar" aria-hidden="true"></span>
          <span className="nav-toggle__bar" aria-hidden="true"></span>
        </button>

        <nav
          className="nav__menu"
          id="site-nav"
          aria-label="Main navigation"
          hidden={isMobile && !open}
          onClick={handleMenuClick}
        >
          <ul className="nav__list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a className="nav__link" href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn--primary nav__cta" href={LINKS.quote}>Request a Quote</a>
        </nav>
      </div>
    </header>
  );
}

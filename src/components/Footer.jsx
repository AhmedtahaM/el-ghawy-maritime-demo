import Icon from './Icon.jsx';
import { LINKS, NAV_LINKS, SITE, SOCIAL_LINKS } from '../data/site.js';
import { SERVICES } from '../data/services.js';
import logo from '../assets/logo.jpg';

// 10. Footer: brand block, quick links, service links, contact details and social links.
// Phone is plain text only (no call or WhatsApp link).
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <div className="logo-badge">
            <img src={logo} width="420" height="376" loading="lazy" decoding="async" alt="EL GHAWY MARITIME logo" />
          </div>
          <p className="footer-tagline">Your Complete Maritime Services Partner</p>
          <p className="footer-text">EL GHAWY MARITIME is an Egyptian maritime company serving international clients. One Name – All Maritime Solutions.</p>
        </div>

        <nav className="footer-col" aria-labelledby="footer-quick">
          <h2 id="footer-quick" className="footer-title">Quick Links</h2>
          <ul className="footer-list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </nav>

        <nav className="footer-col" aria-labelledby="footer-services">
          <h2 id="footer-services" className="footer-title">Services</h2>
          <ul className="footer-list">
            {SERVICES.map((service) => (
              <li key={service.title}><a href="#services">{service.title}</a></li>
            ))}
          </ul>
        </nav>

        {/* Contact block (the nav "Contact" link scrolls here) */}
        <section className="footer-col" id="contact" aria-labelledby="footer-contact">
          <h2 id="footer-contact" className="footer-title">Contact</h2>
          <ul className="contact-list">
            <li>
              <Icon name="pin" className="icon icon--small" />
              <span>Port Fouad, Egypt<br />Egypt, Worldwide</span>
            </li>
            <li>
              <Icon name="mail" className="icon icon--small" />
              <a href={LINKS.quote}>{SITE.email}</a>
            </li>
            <li>
              <Icon name="phone" className="icon icon--small" />
              <span>{SITE.phone}</span>
            </li>
          </ul>
          <ul className="social" aria-label="EL GHAWY MARITIME on social media">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.icon}>
                <a
                  className="social__link"
                  href={social.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={social.label}
                >
                  <Icon name={social.icon} className="" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="container footer-bottom">
        <p>{SITE.copyright}</p>
      </div>
    </footer>
  );
}

import { LINKS, SITE } from '../data/site.js';

// 1. Top bar: contact line above the navbar.
export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <ul className="topbar__list">
          <li><a href={LINKS.email}>{SITE.email}</a></li>
          <li><span>{SITE.phone}</span></li>
          <li><span>{SITE.location}</span></li>
          <li><span>24/7 Support</span></li>
        </ul>
      </div>
    </div>
  );
}

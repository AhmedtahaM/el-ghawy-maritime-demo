import { STATS } from '../data/stats.js';
import heroImage from '../assets/images/hero-container-ship-port.jpg';

// 3. Hero: full-height photo with the headline and highlight row.
// To replace the photo, keep the file name and put the new file in src/assets/images/.
export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <img
        className="hero__media"
        src={heroImage}
        width="1600"
        height="2400"
        alt="Container ship moored at a port terminal beside loading cranes"
        fetchPriority="high"
      />
      <div className="hero__overlay"></div>
      <div className="container hero__content">
        <p className="eyebrow eyebrow--light">From Egypt to Worldwide Destinations!</p>
        <h1 id="hero-title" className="hero__title">Trusted Maritime Solutions, From Egypt to the World</h1>
        <p className="hero__lead">Marine Services, Spare Parts Supply, Seafarer Recruitment, Petroleum Services & Technical Support for global shipping partners.</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#services">Explore Our Services</a>
          <a className="btn btn--outline-light" href="#contact">Contact Us</a>
        </div>
        <ul className="stats" aria-label="Company highlights">
          {STATS.map((stat) => (
            <li className="stats__item" key={stat.value}>
              {stat.text ? (
                <span className="stats__num stats__num--text">{stat.value}</span>
              ) : (
                <>
                  <span className="stats__num">{stat.value}</span>
                  <span className="stats__label">{stat.label}</span>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

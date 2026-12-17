import Icon from './Icon.jsx';
import { SERVICES } from '../data/services.js';

// 4. Services: ten cards, each with an inline line icon.
export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">What We Do</p>
          <h2 id="services-title" className="section-title">Our Services</h2>
          <p className="section-lead">Everything You Need in the Maritime Industry! A single partner for the marine, technical and crew needs of ships calling at Egyptian and international ports.</p>
        </header>

        <div className="grid grid--services">
          {SERVICES.map((service) => (
            <article className="card service-card" key={service.title}>
              <Icon name={service.icon} />
              <h3 className="card__title">{service.title}</h3>
              <p className="card__text">{service.text}</p>
              <a className="card__link" href="#contact">Learn More <span className="visually-hidden">{service.label}</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

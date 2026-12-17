import Icon from './Icon.jsx';
import { FEATURES } from '../data/features.js';

// 7. Why choose us: four short reasons with icons.
export default function WhyChooseUs() {
  return (
    <section className="section section--grey" id="why" aria-labelledby="why-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Why Choose Us</p>
          <h2 id="why-title" className="section-title">A Partner You Can Rely On</h2>
        </header>
        <div className="grid grid--four">
          {FEATURES.map((feature) => (
            <article className="card feature" key={feature.title}>
              <Icon name={feature.icon} />
              <h3 className="card__title">{feature.title}</h3>
              <p className="card__text">{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { LINKS } from '../data/site.js';
import { FEATURED_PARTS } from '../data/parts.js';

// 6. Featured spare parts: three product cards and a request button.
export default function FeaturedParts() {
  return (
    <section className="section" id="spare-parts" aria-labelledby="parts-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Spare Parts</p>
          <h2 id="parts-title" className="section-title">Featured Spare Parts</h2>
          <p className="section-lead">Engine components and control parts supplied for vessels and port equipment.</p>
        </header>

        <div className="grid grid--three">
          {FEATURED_PARTS.map((part) => (
            <article className="card part-card" key={part.title}>
              <div className="part-card__media">
                <img
                  src={part.image}
                  width={part.width}
                  height={part.height}
                  loading="lazy"
                  decoding="async"
                  alt={part.alt}
                />
              </div>
              <h3 className="card__title">{part.title}</h3>
              <p className="card__text">{part.text}</p>
            </article>
          ))}
        </div>
        <div className="section-cta">
          <a className="btn btn--primary" href={LINKS.sparePartsList}>Request Spare Parts List</a>
        </div>
      </div>
    </section>
  );
}

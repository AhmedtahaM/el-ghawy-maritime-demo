import { NEWS } from '../data/news.js';

// 8. News preview: three story cards.
export default function News() {
  return (
    <section className="section" id="news" aria-labelledby="news-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">News</p>
          <h2 id="news-title" className="section-title">Latest from EL GHAWY MARITIME</h2>
        </header>
        <div className="grid grid--three">
          {NEWS.map((item) => (
            <article className="card news-card" key={item.title}>
              <div className="news-card__media">
                <img
                  src={item.image}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  alt={item.alt}
                />
              </div>
              <p className="news-card__meta">{item.meta}</p>
              <h3 className="card__title">{item.title}</h3>
              <p className="card__text">{item.text}</p>
              <a className="card__link" href="#news">Read More <span className="visually-hidden">{item.label}</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

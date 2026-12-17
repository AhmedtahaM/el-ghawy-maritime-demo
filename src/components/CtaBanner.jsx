import { LINKS } from '../data/site.js';

// 9. Call-to-action banner before the footer.
export default function CtaBanner() {
  return (
    <section className="cta-banner" aria-labelledby="cta-title">
      <div className="container cta-banner__inner">
        <h2 id="cta-title" className="cta-banner__title">Need a Reliable Maritime Partner?</h2>
        <p className="cta-banner__text">Your Trusted Partner in the Maritime Industry.</p>
        <a className="btn btn--primary" href={LINKS.quote}>Get a Quote</a>
      </div>
    </section>
  );
}

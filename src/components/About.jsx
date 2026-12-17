import { LINKS } from '../data/site.js';
import aboutImage from '../assets/images/about-port-cranes-sunset.jpg';

// 5. About us preview: photo beside the company summary.
// To replace the photo, keep the file name and put the new file in src/assets/images/.
export default function About() {
  return (
    <section className="section section--grey" id="about" aria-labelledby="about-title">
      <div className="container split">
        <div className="split__media">
          <img
            className="media-frame"
            src={aboutImage}
            width="880"
            height="587"
            loading="lazy"
            decoding="async"
            alt="Port cranes beside container ships at sunset"
          />
        </div>
        <div className="split__body">
          <p className="eyebrow">About Us</p>
          <h2 id="about-title" className="section-title">Who We Are</h2>
          <p>EL GHAWY MARITIME provides a wide range of maritime services, including marine supplies, spare parts, petroleum support, safety solutions, and more – with professional service and commitment to quality.</p>
          <p>Our team focuses on clear communication, careful planning and timely delivery at every stage. We aim to make each port call simpler for our partners.</p>
          <ul className="checklist">
            <li>Certified Crew & Engineers</li>
            <li>Genuine Spare Parts</li>
            <li>Fast Port Turnaround</li>
          </ul>
          <a className="btn btn--teal" href="#contact">Talk to Our Team</a>
        </div>
      </div>
    </section>
  );
}

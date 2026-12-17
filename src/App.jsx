import TopBar from './components/TopBar.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import About from './components/About.jsx';
import FeaturedParts from './components/FeaturedParts.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import News from './components/News.jsx';
import CtaBanner from './components/CtaBanner.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <TopBar />
      <Navbar />

      <main id="main">
        <Hero />
        <Services />
        <About />
        <FeaturedParts />
        <WhyChooseUs />
        <News />
        <CtaBanner />
      </main>

      <Footer />
    </>
  );
}

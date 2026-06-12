import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      {/* Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-content">
          <div className="logo">PRAKRITI<span>INTERIORS</span></div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-bg">
          <img src="/assets/hero.png" alt="Luxury Living Room" />
        </div>
        <div className="container hero-content">
          <h1 className="reveal">Elevating Life Through <br /><span>Exquisite Design</span></h1>
          <p className="reveal-delay">Bespoke interior solutions that blend nature's harmony with modern luxury.</p>
          <div className="hero-btns reveal-delay-2">
            <a href="#contact" className="btn btn-primary">Start a Project</a>
            <a href="#gallery" className="btn">View Portfolio</a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2 className="section-title">Our Expertise</h2>
          <div className="services-grid">
            <div className="service-card">
              <h3>Residential Design</h3>
              <p>Creating personal sanctuaries that reflect your unique lifestyle and aesthetic.</p>
            </div>
            <div className="service-card">
              <h3>Commercial Spaces</h3>
              <p>Designing productive, inspiring environments for businesses to thrive.</p>
            </div>
            <div className="service-card">
              <h3>Sustainable Living</h3>
              <p>Eco-conscious materials and designs that respect the environment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="gallery">
        <div className="container">
          <h2 className="section-title">Portfolio Highlights</h2>
          <div className="gallery-grid">
            <div className="gallery-item">
              <img src="/assets/bedroom.png" alt="Modern Bedroom" />
              <div className="overlay">
                <span>Serene Comfort</span>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/assets/office.png" alt="Custom Workspace" />
              <div className="overlay">
                <span>Minimalist Workspace</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container glass contact-box">
          <h2>Let's Craft Your Vision</h2>
          <p>Ready to transform your space? Our team is here to bring your ideas to life.</p>
          <form className="contact-form">
            <div className="input-group">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
            </div>
            <textarea placeholder="Tell us about your project" rows="5"></textarea>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-logo">PRAKRITI</div>
          <div className="footer-links">
            <p>&copy; 2026 Prakriti Interiors. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

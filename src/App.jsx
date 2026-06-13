import React, { useEffect, useState } from 'react';
import './App.css';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Ahmedabad',
    rating: 5,
    text: 'Bijal completely transformed our living room into something we never thought possible. Every detail was thoughtfully chosen — the warm tones, the textures, the lighting. We get compliments every time someone visits!',
    project: 'Residential Living Room',
  },
  {
    id: 2,
    name: 'Rakesh & Meena Desai',
    location: 'Gandhinagar',
    rating: 5,
    text: 'We handed over our entire 3BHK to Prakriti Interiors and it was the best decision we made. Bijal understood our lifestyle perfectly and delivered a home that feels both luxurious and deeply personal.',
    project: '3BHK Full Home Design',
  },
  {
    id: 3,
    name: 'Ananya Joshi',
    location: 'Himatnagar',
    rating: 5,
    text: 'The office space Bijal designed for our startup is absolutely stunning. Clients always comment on the energy of the space \u2014 professional yet warm. Our team productivity has never been higher!',
    project: 'Commercial Office Space',
  },
  {
    id: 4,
    name: 'Nilesh Prajapati',
    location: 'Mehsana',
    rating: 5,
    text: 'I was skeptical about hiring an interior designer for my café, but Prakriti Interiors exceeded every expectation. The nature-inspired aesthetic draws customers in and keeps them coming back.',
    project: 'Café Interior Design',
  },
];

const blogs = [
  {
    id: 1,
    category: 'Design Tips',
    title: '5 Ways to Bring Nature Indoors with Biophilic Design',
    excerpt: `Biophilic design isn't just a trend — it's a philosophy. Discover how incorporating natural light, organic textures, and living plants can transform the mood and energy of any space.`,
    date: 'May 28, 2026',
    readTime: '4 min read',
    emoji: '🌿',
  },
  {
    id: 2,
    category: 'Trends',
    title: 'Warm Neutrals Are In: Why Beige is the New Black',
    excerpt: `Cold greys are out and warm, earthy neutrals are taking center stage. We explore how cream, camel, and terracotta palettes are redefining luxury interiors in 2026.`,
    date: 'May 12, 2026',
    readTime: '3 min read',
    emoji: '🏺',
  },
  {
    id: 3,
    category: 'How We Work',
    title: 'From Concept to Completion: Our Design Process Explained',
    excerpt: `Ever wondered what happens between your first consultation and the final reveal? Walk through Prakriti Interiors' step-by-step process — from mood boards to material selection to the grand unveiling.`,
    date: 'April 30, 2026',
    readTime: '5 min read',
    emoji: '✏️',
  },
];

function StarRating({ count }) {
  return (
    <div className="stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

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
          <a href="#home" className="logo">
            <img src="/assets/logo.png" alt="Prakriti Interiors" className="logo-img" />
          </a>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-bg">
          <img src="/assets/hero2.png" alt="Luxury Living Room" />
        </div>
        <div className="hero-overlay"></div>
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
          <p className="section-tag">Our Work</p>
          <h2 className="section-title">Portfolio Highlights</h2>
          <div className="gallery-grid">
            <div className="gallery-item gallery-large">
              <img src="/assets/living.png" alt="Luxury Living Room" />
              <div className="overlay">
                <span>Luxury Living Room</span>
              </div>
            </div>
            <div className="gallery-item gallery-large">
              <img src="/assets/bedroom.png" alt="Serene Bedroom" />
              <div className="overlay">
                <span>Serene Bedroom</span>
              </div>
            </div>
            <div className="gallery-item gallery-large">
              <img src="/assets/kitchen.png" alt="Modern Kitchen" />
              <div className="overlay">
                <span>Modern Kitchen</span>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/assets/bathroom.png" alt="Spa Bathroom" />
              <div className="overlay">
                <span>Spa Bathroom</span>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/assets/study.png" alt="Home Study" />
              <div className="overlay">
                <span>Home Study</span>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/assets/office.png" alt="Minimalist Workspace" />
              <div className="overlay">
                <span>Minimalist Workspace</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials">
        <div className="container">
          <p className="section-tag">What Clients Say</p>
          <h2 className="section-title">Loved by Homeowners &amp; Businesses</h2>
          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <div className="testimonial-card" key={t.id}>
                <StarRating count={t.rating} />
                <blockquote>"{t.text}"</blockquote>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.name.charAt(0)}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.location} · {t.project}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="blog">
        <div className="container">
          <p className="section-tag">From Our Studio</p>
          <h2 className="section-title">Design Insights &amp; Inspiration</h2>
          <div className="blog-grid">
            {blogs.map((post) => (
              <article className="blog-card" key={post.id}>
                <div className="blog-emoji">{post.emoji}</div>
                <div className="blog-body">
                  <span className="blog-category">{post.category}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="blog-meta">
                    <span>{post.date}</span>
                    <span className="dot">·</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <p className="section-tag">Get In Touch</p>
          <h2 className="section-title">Let's Create Something Beautiful</h2>
          <p className="contact-subtitle">Ready to transform your space? Reach out directly — we'd love to hear about your vision.</p>

          <div className="contact-centered">
            <div className="contact-info-card">
              <div className="designer-intro">
                <h3>Bijal Patel</h3>
                <span className="designer-role">Interior Designer</span>
              </div>

              <ul className="contact-details">
                <li>
                  <span className="contact-icon" aria-label="Phone">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.07-.93a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </span>
                  <a href="tel:+918469482551">+91 8469482551</a>
                </li>
                <li>
                  <span className="contact-icon" aria-label="Email">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  </span>
                  <a href="mailto:prakritiinteriorsdesign@gmail.com">prakritiinteriorsdesign@gmail.com</a>
                </li>
                <li>
                  <span className="contact-icon" aria-label="Address">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  </span>
                  <address>402, 4th Floor, Utsav Prime,<br />Above Bata Showroom, Mahavirnagar,<br />Himatnagar – 383001</address>
                </li>
                <li>
                  <span className="contact-icon" aria-label="Instagram">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  </span>
                  <a href="https://www.instagram.com/pra.kriti_interiors" target="_blank" rel="noopener noreferrer">@Pra.kriti_interiors</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          {/* Brand Column */}
          <div className="footer-brand">
            <img src="/assets/logo.png" alt="Prakriti Interiors" className="footer-logo-img" />
            <p className="footer-tagline">Elevating spaces through nature-inspired, timeless design.</p>
          </div>

          {/* Contact Column */}
          <div className="footer-contact">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-contact-list">
              <li>
                <span className="footer-icon" aria-label="Phone">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.07-.93a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </span>
                <a href="tel:+918469482551">+91 8469482551</a>
              </li>
              <li>
                <span className="footer-icon" aria-label="Email">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </span>
                <a href="mailto:prakritiinteriorsdesign@gmail.com">prakritiinteriorsdesign@gmail.com</a>
              </li>
              <li>
                <span className="footer-icon" aria-label="Location">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <address>402, 4th Floor, Utsav Prime,<br />Above Bata Showroom, Mahavirnagar,<br />Himatnagar – 383001</address>
              </li>
            </ul>
          </div>

          {/* Social Column */}
          <div className="footer-social-col">
            <h4 className="footer-heading">Follow Us</h4>
            <a
              href="https://www.instagram.com/pra.kriti_interiors"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-insta"
            >
              <span className="footer-icon" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </span>
              @Pra.kriti_interiors
            </a>
            <p className="footer-designer">Designed by<br /><strong>Bijal Patel</strong></p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Prakriti Interiors. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

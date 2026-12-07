import "css/hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hero-content">
          <div className="hero-copy">
            <span className="hero-eyebrow">Furniture for modern living</span>

            <h1 className="hero-title">
              Spaces that feel
              <span> like home.</span>
            </h1>

            <p className="hero-description">
              Thoughtfully designed furniture that brings simplicity, warmth,
              and character into every space.
            </p>

            <div className="hero-actions">
              <a href="/collection" className="hero-primary-button">
                Explore collection
                <span>↗</span>
              </a>

              <a href="/about" className="hero-secondary-button">
                Our story
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85"
                alt="Modern furniture"
                className="hero-image"
              />

              <div className="hero-caption">
                <span>01</span>
                <p>Crafted for everyday living.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

import '../styles/hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="overlay"></div>

      <div className="hero-content">
        <h1>
          We Build Powerful
          <span> E‑Commerce Brands</span>
        </h1>

        <p>
          Website Development, E‑Commerce Management,
          AI Product Shoots, Graphic Designing and
          Myntra Onboarding Solutions.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Start Your Brand</button>
          <button className="secondary-btn">View Portfolio</button>
        </div>
      </div>
    </section>
  )
}

export default Hero
import '../styles/services.css'

function Services() {
  const services = [
    'Website Development',
    'E‑Commerce Management',
    'AI Product Photoshoot',
    'Graphic Designing',
    'Myntra Onboarding',
    'Product Photography'
  ]

  return (
    <section className="services">
      <h2>Our Premium Services</h2>

      <div className="service-grid">
        {services.map((service, index) => (
          <div className="card" key={index}>
            <h3>{service}</h3>
            <p>
              Helping businesses scale faster with modern digital solutions.
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services
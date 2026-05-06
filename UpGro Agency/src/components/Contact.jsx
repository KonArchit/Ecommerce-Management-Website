import '../styles/contact.css'

function Contact() {
  return (
    <section className="contact">
      <h2>Let's Build Your Brand</h2>

      <form>
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Tell us about your business"></textarea>

        <button>Send Message</button>
      </form>
    </section>
  )
}

export default Contact
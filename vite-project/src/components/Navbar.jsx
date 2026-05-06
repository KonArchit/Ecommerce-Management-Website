import '../styles/navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Nexora Commerce</div>

      <ul>
        <li>Home</li>
        <li>Services</li>
        <li>Portfolio</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      <button>Let's Grow</button>
    </nav>
  )
}

export default Navbar
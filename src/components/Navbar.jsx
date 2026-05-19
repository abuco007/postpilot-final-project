import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        <span className="brand-mark">P</span>
        <span>PostPilot</span>
      </NavLink>

      <nav className="nav-links" aria-label="Navigimi kryesor">
        <NavLink to="/">Paneli</NavLink>
        <NavLink to="/planner">Planifikuesi</NavLink>
        <NavLink to="/about">Rreth</NavLink>
      </nav>
    </header>
  )
}

export default Navbar

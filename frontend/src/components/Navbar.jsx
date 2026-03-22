import React, { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './Navbar.css'

const NAV_LINKS = [
  { to: '/',             label: 'Home' },
  { to: '/test-prep',    label: 'Test Prep' },
  { to: '/tutoring',     label: 'Tutoring' },
  { to: '/applications', label: 'Applications' },
  { to: '/resources',    label: 'Resources' },
  { to: '/about',        label: 'About Me' },
  { to: '/contact',      label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => { setOpen(false) }, [location])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">⚕</span>
          <span className="navbar__logo-text">FutureMD<span className="navbar__logo-accent"> Prep</span></span>
        </Link>
        <nav className="navbar__links">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}>{label}</NavLink>
          ))}
        </nav>
        <Link to="/contact" className="btn btn-primary btn-sm navbar__cta">Get Started</Link>
        <button className={`navbar__hamburger${open ? ' open' : ''}`} onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </div>
      <div className={`navbar__mobile${open ? ' navbar__mobile--open' : ''}`}>
        {NAV_LINKS.map(({ to, label }) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`}>{label}</NavLink>
        ))}
        <Link to="/contact" className="btn btn-primary" style={{ marginTop: '.5rem' }}>Get Started</Link>
      </div>
    </header>
  )
}

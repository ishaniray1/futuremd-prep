import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Link to="/" className="footer__logo"><span>⚕</span> FutureMD<span className="footer__logo-accent"> Prep</span></Link>
          <p className="footer__tagline">Expert test prep &amp; tutoring to help you score higher and get into the program you want.</p>
          <div className="footer__contact-info">
            <a href="mailto:FutureMDPrep@gmail.com">FutureMDPrep@gmail.com</a>
            <a href="tel:+19294839597">(929) 483-9597</a>
          </div>
        </div>
        <div className="footer__col">
          <h4>Services</h4>
          <ul>
            <li><Link to="/test-prep">MCAT Prep</Link></li>
            <li><Link to="/test-prep">ACT &amp; SAT Prep</Link></li>
            <li><Link to="/test-prep">GRE Prep</Link></li>
            <li><Link to="/tutoring">Academic Tutoring</Link></li>
            <li><Link to="/applications">Application Support</Link></li>
          </ul>
        </div>
        <div className="footer__col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Me</Link></li>
            <li><Link to="/resources">Resources</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer__col footer__cta-col">
          <h4>Ready to start?</h4>
          <p>Schedule a free consultation and take the first step toward your goal score.</p>
          <Link to="/contact" className="btn btn-primary btn-sm" style={{ marginTop: '.75rem' }}>Book a Consultation</Link>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {new Date().getFullYear()} FutureMD Prep. All rights reserved.</p>
          <p>Built with care for future doctors &amp; scholars.</p>
        </div>
      </div>
    </footer>
  )
}

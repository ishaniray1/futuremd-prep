import React from 'react'
import { Link } from 'react-router-dom'

export default function BookingSuccess() {
  return (
    <section className="section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center', maxWidth: '560px' }}>
        <div style={{ width: '5rem', height: '5rem', background: 'var(--success)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', color: '#fff', margin: '0 auto 1.5rem', boxShadow: '0 0 0 12px #d1fae5' }}>✓</div>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '1rem', color: 'var(--gray-900)' }}>Booking Confirmed!</h1>
        <p style={{ color: 'var(--gray-600)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '2rem' }}>
          Thank you for booking with FutureMD Prep! Ishani will reach out within 1 business day to confirm your session details and schedule.
        </p>
        <p style={{ color: 'var(--gray-500)', fontSize: '.9rem', marginBottom: '2rem' }}>
          A confirmation email has been sent to your inbox. Questions? Email <a href="mailto:FutureMDPrep@gmail.com" style={{ color: 'var(--blue-600)' }}>FutureMDPrep@gmail.com</a>.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary btn-lg">Back to Home</Link>
          <Link to="/resources" className="btn btn-outline btn-lg">Browse Resources</Link>
        </div>
      </div>
    </section>
  )
}

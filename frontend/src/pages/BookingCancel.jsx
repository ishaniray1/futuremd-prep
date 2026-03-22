import React from 'react'
import { Link } from 'react-router-dom'

export default function BookingCancel() {
  return (
    <section className="section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center', maxWidth: '560px' }}>
        <div style={{ width: '5rem', height: '5rem', background: 'var(--gray-200)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', color: 'var(--gray-500)', margin: '0 auto 1.5rem' }}>✕</div>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '1rem', color: 'var(--gray-900)' }}>Booking Cancelled</h1>
        <p style={{ color: 'var(--gray-600)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '2rem' }}>
          No worries — your booking was not completed and you have not been charged. You can try again whenever you're ready.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/test-prep" className="btn btn-primary btn-lg">Try Again</Link>
          <Link to="/contact" className="btn btn-outline btn-lg">Contact Us</Link>
        </div>
      </div>
    </section>
  )
}

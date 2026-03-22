import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Contact.css'

const SERVICES_LIST = ['MCAT Preparation','ACT Preparation','SAT Preparation','GRE Preparation','Academic Tutoring (STEM)','MD/PhD Application Support','General Inquiry']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '', hearAbout: '' })
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) { setErrorMsg('Please fill in your name, email, and message.'); return }
    setErrorMsg(''); setStatus('loading')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json()
      if (res.ok && data.success) { setStatus('success'); setForm({ name: '', email: '', phone: '', service: '', message: '', hearAbout: '' }) }
      else { setErrorMsg(data.error || 'Something went wrong. Please email us directly.'); setStatus('error') }
    } catch { setErrorMsg('Unable to send message. Please email FutureMDPrep@gmail.com directly.'); setStatus('error') }
  }

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="container">
          <span className="badge" style={{ background: 'rgba(255,255,255,.15)', color: '#fff', marginBottom: '1rem' }}>Contact</span>
          <h1>Ready to Start Your Prep Journey?</h1>
          <p>Tell us about your goals. Ishani will get back to you within one business day with next steps.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-form-wrap">
            <h2 className="contact-form-wrap__title">Send a Message</h2>
            <p className="contact-form-wrap__sub">Fill out the form below and Ishani will respond within 1 business day.</p>
            {status === 'success' ? (
              <div className="contact-success">
                <div className="contact-success__icon">✓</div>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out! Ishani will get back to you within one business day.</p>
                <button className="btn btn-outline" onClick={() => setStatus('idle')} style={{ marginTop: '1rem' }}>Send Another Message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                {errorMsg && <div style={{ padding: '.75rem 1rem', background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: '6px', marginBottom: '1rem', fontSize: '.875rem', color: '#b91c1c' }}>{errorMsg}</div>}
                <div className="contact-form__row">
                  <div className="form-group"><label>Full Name *</label><input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required /></div>
                  <div className="form-group"><label>Email Address *</label><input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required /></div>
                </div>
                <div className="contact-form__row">
                  <div className="form-group"><label>Phone Number (optional)</label><input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="(555) 000-0000" /></div>
                  <div className="form-group"><label>Service Interested In</label><select name="service" value={form.service} onChange={handleChange}><option value="">Select a service...</option>{SERVICES_LIST.map(s => <option key={s} value={s}>{s}</option>)}</select></div>
                </div>
                <div className="form-group"><label>Message / Goals *</label><textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell Ishani about your goals, current score, target score, timeline, or any questions you have..." rows={5} required /></div>
                <div className="form-group"><label>How did you hear about FutureMD Prep? (optional)</label><input name="hearAbout" value={form.hearAbout} onChange={handleChange} placeholder="e.g. Google, friend referral, social media..." /></div>
                <button type="submit" className="btn btn-primary btn-lg contact-form__submit" disabled={status === 'loading'}>
                  {status === 'loading' ? <><span className="contact-form__spinner" /> Sending...</> : 'Send Message →'}
                </button>
              </form>
            )}
          </div>

          <div className="contact-sidebar">
            <div className="contact-info card">
              <h3>Contact Information</h3>
              <div className="contact-info__items">
                <div className="contact-info__item"><div className="contact-info__icon">✉️</div><div><div className="contact-info__label">Email</div><a href="mailto:FutureMDPrep@gmail.com" className="contact-info__value">FutureMDPrep@gmail.com</a></div></div>
                <div className="contact-info__item"><div className="contact-info__icon">📞</div><div><div className="contact-info__label">Phone</div><a href="tel:+19294839597" className="contact-info__value">(929) 483-9597</a></div></div>
                <div className="contact-info__item"><div className="contact-info__icon">📍</div><div><div className="contact-info__label">Location</div><div className="contact-info__value">United States (Remote)</div></div></div>
                <div className="contact-info__item"><div className="contact-info__icon">⏱️</div><div><div className="contact-info__label">Response Time</div><div className="contact-info__value">Within 1 business day</div></div></div>
              </div>
            </div>
            <div className="contact-quick card">
              <h3>Quick Actions</h3>
              <a href="mailto:FutureMDPrep@gmail.com" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: '.75rem' }}>✉️ Email Directly</a>
              <a href="tel:+19294839597" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>📞 Call Now</a>
            </div>
            <div className="contact-services card">
              <h3>Services Available</h3>
              <ul className="check-list"><li>MCAT Preparation</li><li>ACT &amp; SAT Prep</li><li>GRE Preparation</li><li>Academic Tutoring (all STEM)</li><li>MD/PhD Application Support</li><li>Interview Preparation</li></ul>
              <Link to="/about" className="contact-services__link">Learn more about Ishani →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

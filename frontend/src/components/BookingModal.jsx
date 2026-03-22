import React, { useState } from 'react'
import './BookingModal.css'

const SERVICES = [
  { id: 'tutoring_1on1_single', label: '1-on-1 Tutoring — Single Session', price: '$55', description: 'One personalized tutoring session (MCAT, ACT, SAT, GRE, or academic subject).' },
  { id: 'tutoring_1on1_4pack', label: '1-on-1 Tutoring — 4-Session Pack', price: '$200', description: '4 sessions at a discounted rate. Best for focused test prep or subject review.' },
  { id: 'tutoring_1on1_8pack', label: '1-on-1 Tutoring — 8-Session Pack', price: '$380', description: '8 sessions — ideal for comprehensive MCAT or semester-long tutoring.' },
  { id: 'group_session', label: 'Group Session', price: '$35', description: 'One group session (up to 6 students). Structured curriculum and practice exams.' },
  { id: 'application_consult', label: 'Application Support — Initial Consultation', price: '$75', description: 'One-hour strategy session to discuss your application goals and plan.' },
  { id: 'mcat_prep_package', label: 'MCAT Prep Package — 10 Sessions', price: '$450', description: '10 focused MCAT sessions with full-length practice exams and score analysis.' },
]

export default function BookingModal({ service, onClose }) {
  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState(
    service ? SERVICES.find(s => s.label.toLowerCase().includes(service.toLowerCase().split('—')[0].trim().toLowerCase())) || SERVICES[0] : SERVICES[0]
  )
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '', preferredDate: '' })
  const [error, setError] = useState('')

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleCheckout = async () => {
    if (!form.name || !form.email) { setError('Please fill in your name and email.'); return }
    setError(''); setStep(3)
    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serviceId: selectedService.id, serviceLabel: selectedService.label, customerName: form.name, customerEmail: form.email, customerPhone: form.phone, notes: form.notes, preferredDate: form.preferredDate }),
      })
      const data = await res.json()
      if (data.url) { window.location.href = data.url }
      else { setError(data.error || 'Something went wrong. Please try again or contact us directly.'); setStep(2) }
    } catch { setError('Unable to connect. Please email FutureMDPrep@gmail.com directly.'); setStep(2) }
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>
        <div className="modal__header">
          <div className="modal__icon">⚕</div>
          <h2 className="modal__title">Book a Session</h2>
          <p className="modal__subtitle">Secure checkout powered by Stripe</p>
        </div>
        {step === 1 && (
          <div className="modal__body">
            <h3 className="modal__section-title">Select a Service</h3>
            <div className="service-options">
              {SERVICES.map(s => (
                <label key={s.id} className={`service-option${selectedService.id === s.id ? ' service-option--selected' : ''}`}>
                  <input type="radio" name="service" value={s.id} checked={selectedService.id === s.id} onChange={() => setSelectedService(s)} />
                  <div className="service-option__content">
                    <div className="service-option__top">
                      <span className="service-option__label">{s.label}</span>
                      <span className="service-option__price">{s.price}</span>
                    </div>
                    <p className="service-option__desc">{s.description}</p>
                  </div>
                </label>
              ))}
            </div>
            <button className="btn btn-primary btn-lg modal__next" onClick={() => setStep(2)}>Continue →</button>
          </div>
        )}
        {step === 2 && (
          <div className="modal__body">
            <button className="modal__back" onClick={() => setStep(1)}>← Back</button>
            <div className="modal__selected-service">
              <span>{selectedService.label}</span>
              <span className="modal__selected-price">{selectedService.price}</span>
            </div>
            <h3 className="modal__section-title">Your Details</h3>
            {error && <div style={{ padding: '.75rem', background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: '6px', marginBottom: '1rem', fontSize: '.875rem', color: '#b91c1c' }}>{error}</div>}
            <div className="form-group"><label>Full Name *</label><input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" /></div>
            <div className="form-group"><label>Email Address *</label><input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" /></div>
            <div className="form-group"><label>Phone Number (optional)</label><input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="(555) 000-0000" /></div>
            <div className="form-group"><label>Preferred Date/Time (optional)</label><input name="preferredDate" value={form.preferredDate} onChange={handleChange} placeholder="e.g. Weekday evenings, Saturdays" /></div>
            <div className="form-group"><label>Notes / Goals (optional)</label><textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Tell Ishani about your goals, current score, target score, etc." rows={3} /></div>
            <div className="modal__stripe-note"><span>🔒</span> You'll be redirected to Stripe's secure checkout to complete payment.</div>
            <button className="btn btn-primary btn-lg modal__next" onClick={handleCheckout}>Proceed to Payment →</button>
          </div>
        )}
        {step === 3 && (
          <div className="modal__body modal__loading">
            <div className="modal__spinner" />
            <p>Redirecting to secure checkout...</p>
          </div>
        )}
      </div>
    </div>
  )
}

import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import BookingModal from '../components/BookingModal'
import './ServicePage.css'

const SERVICES = [
  { icon: '✍️', title: 'Personal Statement Brainstorming', desc: 'Uncover your unique story and identify the experiences that will make your application stand out.' },
  { icon: '📝', title: 'Essay Drafting & Editing', desc: 'Collaborative drafting and detailed revision feedback to craft compelling, authentic essays.' },
  { icon: '🗺️', title: 'Application Strategy & Timeline', desc: 'Build a strategic application plan with school selection, deadlines, and a realistic timeline.' },
  { icon: '🎤', title: 'Interview Preparation', desc: 'Mock interviews, MMI practice, and coaching on how to present yourself confidently and authentically.' },
  { icon: '🏫', title: 'Program Research Guidance', desc: 'Navigate the complex landscape of MD, MD/PhD, and PhD programs to find the right fit for your goals.' },
  { icon: '🤝', title: 'Ongoing Mentorship', desc: 'Continuous support throughout the entire application cycle — from AMCAS to acceptance.' },
]

const PROGRAMS = [
  { label: 'MD Programs', icon: '🏥', desc: 'Allopathic medical school applications via AMCAS. Personal statement, secondary essays, and interview prep.' },
  { label: 'MD/PhD Programs', icon: '🔬', desc: 'Dual-degree applications via AMCAS. Research narrative, why MD/PhD essay, and program-specific strategy.' },
  { label: 'PhD Programs', icon: '🎓', desc: 'Graduate school applications. Statement of purpose, research experience narrative, and faculty outreach.' },
  { label: 'DO Programs', icon: '⚕️', desc: 'Osteopathic medical school applications via AACOMAS. Personal statement and secondary essay support.' },
]

const TESTIMONIALS = [
  { quote: "The personal statement editing transformed my application. Ishani helped me tell my story authentically and highlight what makes me unique. I got into my dream MD/PhD program.", name: 'Alex T.', role: 'MD/PhD Program Candidate' },
  { quote: "I was overwhelmed preparing for both the MCAT and applications. Ishani helped me organize my study plan and polish my personal statement. Worth every penny.", name: 'Terrence K.', role: 'Pre-med student, accepted to MD' },
  { quote: "Beyond test prep, Ishani's mentoring helped me prepare for med school interviews and navigate the entire application process. The guidance was invaluable.", name: 'Riley N.', role: 'Medical School Applicant' },
]

export default function Applications() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="service-page">
      <section className="page-hero">
        <div className="container">
          <span className="badge" style={{ background: 'rgba(255,255,255,.15)', color: '#fff', marginBottom: '1rem' }}>Application Support</span>
          <h1>Get Into Your Dream MD, MD/PhD, or PhD Program</h1>
          <p>End-to-end application guidance from someone who's been through the process. Personal statements, essays, interview prep, and strategic mentoring — all personalized to your story.</p>
          <div className="hero-actions">
            <button className="btn btn-white btn-lg" onClick={() => setModalOpen(true)}>Schedule a Consultation</button>
            <Link to="/contact" className="btn btn-outline-white btn-lg">Ask a Question</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header"><span className="eyebrow">Programs We Support</span><h2>Guidance for Every Path to Medicine &amp; Research</h2></div>
          <div className="grid-4">{PROGRAMS.map(p => (<div key={p.label} className="program-card card"><div className="program-card__icon">{p.icon}</div><h3 className="program-card__title">{p.label}</h3><p className="program-card__desc">{p.desc}</p></div>))}</div>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <div className="section-header"><span className="eyebrow">What's Included</span><h2>Comprehensive Application Support</h2></div>
          <div className="grid-3">{SERVICES.map(s => (<div key={s.title} className="feature-card card"><div className="feature-card__icon">{s.icon}</div><h3 className="feature-card__title">{s.title}</h3><p className="feature-card__desc">{s.desc}</p></div>))}</div>
        </div>
      </section>

      <section className="section section--blue-light">
        <div className="container">
          <div className="service-split">
            <div className="service-split__content">
              <span className="eyebrow">Why Work with Ishani</span>
              <h2>Guidance from Someone Who's Navigated the Process</h2>
              <p>As an admitted MD candidate, Ishani has personally navigated the medical school application process. She understands what admissions committees are looking for and how to help you present your best self authentically.</p>
              <ul className="check-list" style={{ marginTop: '1.25rem' }}>
                <li>Admitted MD candidate with firsthand experience</li>
                <li>523 MCAT (100th percentile) — understands the full journey</li>
                <li>Helped students get into top MD and MD/PhD programs</li>
                <li>Personalized approach — no cookie-cutter templates</li>
                <li>Available throughout the entire application cycle</li>
              </ul>
              <button className="btn btn-primary" style={{ marginTop: '1.75rem' }} onClick={() => setModalOpen(true)}>Schedule a Consultation</button>
            </div>
            <div className="service-split__highlight">
              <div className="highlight-box">
                <div className="highlight-box__score" style={{ fontSize: '1.5rem' }}>MD Candidate</div>
                <div className="highlight-box__label">Admitted to Medical School</div>
                <div className="highlight-box__divider" />
                <ul className="check-list" style={{ textAlign: 'left' }}>
                  <li>523 MCAT (100th percentile)</li><li>B.S. Chemistry &amp; Biochemistry</li><li>Oklahoma State University</li><li>7+ years tutoring experience</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '600px' }}>
          <div className="section-header"><span className="eyebrow">Pricing</span><h2>Custom Application Support Packages</h2><p>Application support is priced based on the scope of your needs. Schedule a free consultation to discuss your goals and get a custom quote.</p></div>
          <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '.5rem' }}>🎓</div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '.5rem' }}>Application Support Package</h3>
            <div className="pricing-card__price" style={{ justifyContent: 'center', margin: '.75rem 0' }}><span className="pricing-card__amount">Custom</span><span className="pricing-card__period">/ package</span></div>
            <p style={{ color: 'var(--gray-500)', marginBottom: '1.5rem' }}>Tailored to your specific programs, timeline, and needs.</p>
            <ul className="check-list" style={{ textAlign: 'left', marginBottom: '2rem' }}>
              <li>Personal statement brainstorming &amp; drafting</li><li>Essay editing &amp; revision feedback</li><li>Application strategy &amp; timeline planning</li><li>Interview preparation &amp; practice</li><li>Program research guidance</li><li>Ongoing mentorship throughout the process</li>
            </ul>
            <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setModalOpen(true)}>Schedule Free Consultation</button>
          </div>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <div className="section-header"><span className="eyebrow">Student Success</span><h2>Students Who Got In</h2></div>
          <div className="grid-3">{TESTIMONIALS.map(t => (<div key={t.name} className="testimonial-mini card"><div className="testimonial-mini__stars">★★★★★</div><p className="testimonial-mini__quote">"{t.quote}"</p><div className="testimonial-mini__author"><div className="testimonial-mini__avatar">{t.name.charAt(0)}</div><div><div className="testimonial-mini__name">{t.name}</div><div className="testimonial-mini__role">{t.role}</div></div></div></div>))}</div>
        </div>
      </section>

      <section className="section section--blue">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.75rem,3vw,2.25rem)', marginBottom: '1rem' }}>Ready to Build Your Best Application?</h2>
          <p style={{ color: 'var(--blue-100)', marginBottom: '2rem', maxWidth: '520px', margin: '0 auto 2rem' }}>Schedule a free consultation to discuss your goals and how FutureMD Prep can help you get in.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-white btn-lg" onClick={() => setModalOpen(true)}>Schedule Consultation</button>
            <Link to="/contact" className="btn btn-outline-white btn-lg">Contact Us</Link>
          </div>
        </div>
      </section>

      {modalOpen && <BookingModal service="Application Support — Consultation" onClose={() => setModalOpen(false)} />}
    </div>
  )
}

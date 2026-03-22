import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import BookingModal from '../components/BookingModal'
import './ServicePage.css'

const MCAT_FEATURES = [
  { icon: '📋', title: 'Full-Length Practice Exams', desc: 'Complete timed exams that mirror test day conditions, revealing exactly where you need focused study time.' },
  { icon: '🔬', title: 'Section-by-Section Breakdown', desc: 'Chemistry, biology, biochemistry, psychology, and critical analysis covered in depth with strategy for each topic.' },
  { icon: '🎯', title: 'One-on-One Strategy Sessions', desc: 'Work directly with Ishani to develop a personalized study plan aligned with your timeline and target score.' },
  { icon: '📊', title: 'Detailed Score Analysis', desc: 'After each practice exam, get a breakdown of your performance with specific recommendations for improvement.' },
  { icon: '📚', title: 'Content Review Resources', desc: 'Access study guides, video explanations, and reference materials covering all MCAT concepts and question types.' },
  { icon: '🧠', title: 'Test-Day Readiness', desc: "Confidence coaching and final review sessions to ensure you're mentally and strategically prepared for exam day." },
]

const OTHER_TESTS = [
  { exam: 'ACT', icon: '✏️', desc: 'Complete ACT coaching covering English, math, reading, and science with targeted practice and timed test simulations.', highlights: ['English & Reading strategies', 'Math content review', 'Science reasoning skills', 'Timed practice tests'] },
  { exam: 'SAT', icon: '📐', desc: 'Strategic SAT coaching for evidence-based reading, writing, and math. Includes diagnostic assessments and personalized study plans.', highlights: ['Evidence-based reading', 'Writing & language', 'Math (no-calc & calc)', 'Diagnostic assessment'] },
  { exam: 'GRE', icon: '🎓', desc: 'Graduate-level GRE coaching for quantitative reasoning, verbal reasoning, and analytical writing. Includes strategy sessions and full-length practice tests.', highlights: ['Quantitative reasoning', 'Verbal reasoning', 'Analytical writing', 'Full-length practice tests'] },
]

const TESTIMONIALS = [
  { quote: "FutureMD Prep transformed my MCAT prep. The structured approach and personalized feedback took me from struggling with timing to breaking 520.", name: 'Brooke M.', role: 'Medical school applicant, MCAT 520+' },
  { quote: "The ACT prep was exactly what I needed. Clear strategies, timed practice, and honest feedback. Improved my score 4 points and got into my reach school with a scholarship.", name: 'Tyler L.', role: 'High school student, ACT improvement' },
  { quote: "The GRE prep was thorough and realistic. The practice tests matched the actual exam format. I scored higher than I expected and got into my target graduate program.", name: 'James W.', role: 'Graduate school applicant, GRE preparation' },
]

export default function TestPrep() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedService, setSelectedService] = useState(null)
  const openBooking = (service) => { setSelectedService(service); setModalOpen(true) }

  return (
    <div className="service-page">
      <section className="page-hero">
        <div className="container">
          <span className="badge" style={{ background: 'rgba(255,255,255,.15)', color: '#fff', marginBottom: '1rem' }}>Test Preparation</span>
          <h1>Score Higher on the Exam That Matters Most</h1>
          <p>FutureMD Prep helps you master the MCAT, ACT, SAT, GRE, and more with personalized strategies designed for real results.</p>
          <div className="hero-actions">
            <button className="btn btn-white btn-lg" onClick={() => openBooking('MCAT Prep — 1-on-1 Session')}>Book a Session</button>
            <a href="tel:+19294839597" className="btn btn-outline-white btn-lg">Call for Free Consultation</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-split">
            <div className="service-split__content">
              <span className="eyebrow">MCAT Preparation</span>
              <h2>Master the MCAT with Targeted Strategy &amp; Expert Guidance</h2>
              <p>FutureMD Prep breaks down the MCAT into manageable sections with structured lessons, full-length practice exams, and personalized feedback. Ishani scored 523 (100th percentile) — she knows exactly what it takes.</p>
              <div className="service-split__actions">
                <button className="btn btn-primary" onClick={() => openBooking('MCAT Prep — 1-on-1 Session')}>Start MCAT Prep</button>
                <Link to="/resources" className="btn btn-outline">View Study Resources</Link>
              </div>
            </div>
            <div className="service-split__highlight">
              <div className="highlight-box">
                <div className="highlight-box__score">523</div>
                <div className="highlight-box__label">Ishani's MCAT Score</div>
                <div className="highlight-box__sub">100th Percentile</div>
                <div className="highlight-box__divider" />
                <p className="highlight-box__note">Your tutor has been exactly where you are — and knows the path forward.</p>
              </div>
            </div>
          </div>
          <div className="grid-3" style={{ marginTop: '3rem' }}>
            {MCAT_FEATURES.map(f => (<div key={f.title} className="feature-card card"><div className="feature-card__icon">{f.icon}</div><h3 className="feature-card__title">{f.title}</h3><p className="feature-card__desc">{f.desc}</p></div>))}
          </div>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <div className="section-header"><span className="eyebrow">ACT · SAT · GRE</span><h2>Prep for Your Next Standardized Test</h2><p>Targeted prep strategies that fit your timeline and goals.</p></div>
          <div className="grid-3">
            {OTHER_TESTS.map(t => (
              <div key={t.exam} className="exam-card card">
                <div className="exam-card__header"><span className="exam-card__icon">{t.icon}</span><h3>{t.exam} Preparation</h3></div>
                <p className="exam-card__desc">{t.desc}</p>
                <ul className="check-list" style={{ margin: '1rem 0' }}>{t.highlights.map(h => <li key={h}>{h}</li>)}</ul>
                <button className="btn btn-outline btn-sm" style={{ marginTop: 'auto' }} onClick={() => openBooking(`${t.exam} Prep — 1-on-1 Session`)}>Book {t.exam} Prep</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--blue-light">
        <div className="container">
          <div className="section-header"><span className="eyebrow">How It Works</span><h2>Our Test Prep Process Built for Your Goals</h2></div>
          <div className="process-steps">
            {[
              { num: '1', title: 'Diagnostic Assessment', desc: 'Take a full-length practice test to establish your baseline score and identify weak areas.' },
              { num: '2', title: 'Custom Study Plan', desc: 'Receive a personalized roadmap based on your diagnostic results, target score, and timeline.' },
              { num: '3', title: 'Focused Sessions', desc: 'Work through targeted lessons, practice problems, and strategy coaching with Ishani.' },
              { num: '4', title: 'Track & Adjust', desc: 'Regular check-ins and score analysis to keep you on track and adjust the plan as needed.' },
            ].map(s => (
              <div key={s.num} className="process-step">
                <div className="process-step__num">{s.num}</div>
                <div><h3>{s.title}</h3><p>{s.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header"><span className="eyebrow">Student Success</span><h2>Real Results from Real Students</h2></div>
          <div className="grid-3">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="testimonial-mini card">
                <div className="testimonial-mini__stars">★★★★★</div>
                <p className="testimonial-mini__quote">"{t.quote}"</p>
                <div className="testimonial-mini__author"><div className="testimonial-mini__avatar">{t.name.charAt(0)}</div><div><div className="testimonial-mini__name">{t.name}</div><div className="testimonial-mini__role">{t.role}</div></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--blue">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.75rem,3vw,2.25rem)', marginBottom: '1rem' }}>Start Your Test Prep Journey Today</h2>
          <p style={{ color: 'var(--blue-100)', marginBottom: '2rem', maxWidth: '520px', margin: '0 auto 2rem' }}>Get personalized guidance, expert strategies, and the support you need to score higher.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-white btn-lg" onClick={() => openBooking('Test Prep — 1-on-1 Session')}>Book a Session</button>
            <Link to="/contact" className="btn btn-outline-white btn-lg">Contact Us</Link>
          </div>
        </div>
      </section>

      {modalOpen && <BookingModal service={selectedService} onClose={() => setModalOpen(false)} />}
    </div>
  )
}

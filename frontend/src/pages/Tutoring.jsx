import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import BookingModal from '../components/BookingModal'
import './ServicePage.css'

const SUBJECTS = [
  { icon: '⚗️', subject: 'Chemistry', levels: 'Middle school → Graduate', desc: 'General, organic, inorganic, and physical chemistry. AP Chemistry and college-level coursework.' },
  { icon: '🧬', subject: 'Biochemistry', levels: 'College → Graduate', desc: 'Metabolic pathways, enzyme kinetics, molecular biology, and MCAT biochemistry.' },
  { icon: '🔬', subject: 'Biology', levels: 'Middle school → Graduate', desc: 'Cell biology, genetics, ecology, AP Biology, and college-level biology courses.' },
  { icon: '⚡', subject: 'Physics', levels: 'High school → College', desc: 'Mechanics, electricity, magnetism, waves, and AP/college physics.' },
  { icon: '📐', subject: 'Mathematics', levels: 'Middle school → College', desc: 'Algebra, geometry, pre-calculus, calculus, statistics, and biostatistics.' },
  { icon: '🧠', subject: 'Psychology', levels: 'High school → College', desc: 'Introductory psychology, AP Psychology, and MCAT behavioral sciences.' },
  { icon: '📊', subject: 'Statistics', levels: 'College → Graduate', desc: 'Biostatistics, medical statistics, Bayesian statistics, and research methods.' },
  { icon: '🏫', subject: 'AP Courses', levels: 'High school', desc: 'AP Biology, AP Chemistry, AP Physics, AP Psychology, AP Statistics, and more.' },
]

export default function Tutoring() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedService, setSelectedService] = useState(null)
  const openBooking = (service) => { setSelectedService(service); setModalOpen(true) }

  return (
    <div className="service-page">
      <section className="page-hero">
        <div className="container">
          <span className="badge" style={{ background: 'rgba(255,255,255,.15)', color: '#fff', marginBottom: '1rem' }}>Academic Tutoring</span>
          <h1>Expert STEM Tutoring for Every Level</h1>
          <p>Personalized academic tutoring from middle school through graduate level. Chemistry, biology, physics, math, psychology, and more — taught by someone who's mastered it all.</p>
          <div className="hero-actions">
            <button className="btn btn-white btn-lg" onClick={() => openBooking('Academic Tutoring — 1-on-1 Session')}>Book a Session</button>
            <Link to="/contact" className="btn btn-outline-white btn-lg">Ask a Question</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header"><span className="eyebrow">Subjects Covered</span><h2>Comprehensive STEM Tutoring</h2><p>With degrees in Chemistry and Biochemistry and minors in Neuroscience, Psychology, Biology, and Biostatistics, Ishani covers the full spectrum of STEM subjects.</p></div>
          <div className="grid-4">
            {SUBJECTS.map(s => (
              <div key={s.subject} className="subject-card card">
                <div className="subject-card__icon">{s.icon}</div>
                <h3 className="subject-card__title">{s.subject}</h3>
                <div className="subject-card__levels">{s.levels}</div>
                <p className="subject-card__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--blue-light">
        <div className="container">
          <div className="service-split">
            <div className="service-split__content">
              <span className="eyebrow">Teaching Approach</span>
              <h2>Personalized Learning That Adapts to How You Learn Best</h2>
              <p>Every student learns differently. FutureMD Prep focuses on understanding your strengths, identifying gaps, and building a study plan that actually works for you.</p>
              <ul className="check-list" style={{ marginTop: '1.25rem' }}>
                <li>Learning-style-driven instruction</li>
                <li>Concept-first approach — understand, don't just memorize</li>
                <li>Real-time feedback and course correction</li>
                <li>Regular progress check-ins</li>
                <li>Flexible pacing — go as fast or slow as you need</li>
                <li>Study materials and practice problems provided</li>
              </ul>
            </div>
            <div className="service-split__highlight">
              <div className="approach-stats">
                <div className="approach-stat"><div className="approach-stat__value">7+</div><div className="approach-stat__label">Years of tutoring experience</div></div>
                <div className="approach-stat"><div className="approach-stat__value">20+</div><div className="approach-stat__label">Average point improvement</div></div>
                <div className="approach-stat"><div className="approach-stat__value">All</div><div className="approach-stat__label">Grade levels: middle school → grad</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header"><span className="eyebrow">Session Formats</span><h2>Choose the Format That Works for You</h2></div>
          <div className="format-grid">
            <div className="format-card card format-card--featured" style={{ position: 'relative' }}>
              <div className="pricing-card__badge">Most Popular</div>
              <div className="format-card__icon">👤</div>
              <h3 className="format-card__title">1-on-1 Tutoring</h3>
              <div className="pricing-card__price"><span className="pricing-card__amount">$45–65</span><span className="pricing-card__period">/ session</span></div>
              <p className="format-card__desc">Fully personalized instruction tailored to your specific subject, learning style, and pace.</p>
              <ul className="check-list" style={{ margin: '1.25rem 0' }}>
                <li>Adaptive learning matched to your pace</li><li>Real-time feedback and strategy coaching</li><li>Practice materials and study guides</li><li>Progress tracking between sessions</li><li>Flexible scheduling</li><li>Discounted packages for multiple sessions/week</li>
              </ul>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 'auto' }} onClick={() => openBooking('1-on-1 Tutoring')}>Book 1-on-1 Session</button>
            </div>
            <div className="format-card card">
              <div className="format-card__icon">👥</div>
              <h3 className="format-card__title">Group Sessions</h3>
              <div className="pricing-card__price"><span className="pricing-card__amount">$35</span><span className="pricing-card__period">/ session</span></div>
              <p className="format-card__desc">Learn alongside other students in focused group sessions. Up to 6 students per session.</p>
              <ul className="check-list" style={{ margin: '1.25rem 0' }}>
                <li>Structured curriculum</li><li>Collaborative problem-solving</li><li>Full-length practice exams</li><li>Access to study materials</li><li>Email support between sessions</li><li>Flexible enrollment</li>
              </ul>
              <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', marginTop: 'auto' }} onClick={() => openBooking('Group Session')}>Book Group Session</button>
            </div>
          </div>
          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--gray-500)', fontSize: '.9rem' }}>
            Discounted packages available for students booking multiple sessions per week. <Link to="/contact" style={{ color: 'var(--blue-600)' }}>Contact us for details.</Link>
          </p>
        </div>
      </section>

      <section className="section section--blue">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.75rem,3vw,2.25rem)', marginBottom: '1rem' }}>Ready to Improve Your Grades?</h2>
          <p style={{ color: 'var(--blue-100)', marginBottom: '2rem', maxWidth: '520px', margin: '0 auto 2rem' }}>Book your first session today and start building the skills and confidence you need to succeed.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-white btn-lg" onClick={() => openBooking('Academic Tutoring — 1-on-1 Session')}>Book a Session</button>
            <Link to="/contact" className="btn btn-outline-white btn-lg">Contact Us</Link>
          </div>
        </div>
      </section>

      {modalOpen && <BookingModal service={selectedService} onClose={() => setModalOpen(false)} />}
    </div>
  )
}

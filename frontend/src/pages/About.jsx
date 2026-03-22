import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './About.css'

const CREDENTIALS = [
  { icon: '🏆', label: '523 MCAT', sub: '100th Percentile' },
  { icon: '📝', label: '34 ACT', sub: '99th Percentile' },
  { icon: '🎓', label: 'B.S. Chemistry', sub: 'Oklahoma State University' },
  { icon: '🔬', label: 'B.S. Biochemistry', sub: 'Oklahoma State University' },
  { icon: '🏥', label: 'MD Candidate', sub: 'Admitted to Medical School' },
  { icon: '📚', label: '7+ Years', sub: 'Tutoring Experience' },
]

const FAQ = [
  { q: 'What test prep services does FutureMD Prep offer?', a: 'FutureMD Prep offers comprehensive preparation for the MCAT, ACT, SAT, GRE, and state-level examinations. Each program includes personalized strategy sessions, full-length practice exams, detailed score analysis, and content review resources.' },
  { q: 'Do you offer tutoring for high school and college courses?', a: 'Yes! Tutoring is available for students from middle school through graduate level. Subjects include chemistry, biochemistry, biology, physics, mathematics, psychology, statistics, and AP courses.' },
  { q: "What's included in your application support services?", a: 'Application support includes personal statement brainstorming and drafting, secondary essay editing, application strategy and timeline planning, interview preparation, program research guidance, and ongoing mentorship throughout the process.' },
  { q: 'Can I get one-on-one tutoring or do you only offer group sessions?', a: 'Both options are available. One-on-one sessions ($45–65/session) offer fully personalized instruction. Group sessions ($35/session, up to 6 students) provide structured curriculum and collaborative learning.' },
  { q: 'How do I schedule a session with FutureMD Prep?', a: 'You can book directly through the website using the "Book a Session" button, or contact Ishani at FutureMDPrep@gmail.com or (929) 483-9597. Sessions are confirmed within 24 hours.' },
  { q: 'How long does test prep typically take?', a: 'It depends on your starting point and target score. MCAT prep typically takes 3–6 months. ACT/SAT prep can show significant improvement in 6–12 weeks. Ishani will create a personalized timeline based on your diagnostic results.' },
]

export default function About() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <span className="badge" style={{ background: 'rgba(255,255,255,.15)', color: '#fff', marginBottom: '1rem' }}>About FutureMD Prep</span>
          <h1>Test Prep &amp; Tutoring Built on Real Experience</h1>
          <p>Meet Ishani R — founder of FutureMD Prep, 523 MCAT scorer, admitted MD candidate, and your guide through every step of your academic journey.</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-bio">
          <div className="about-bio__photo">
            <div className="about-bio__photo-placeholder"><span className="about-bio__initials">IR</span><p className="about-bio__photo-note">Add your photo here</p></div>
            <div className="about-bio__contact-card card">
              <h4>Get in Touch</h4>
              <a href="mailto:FutureMDPrep@gmail.com" className="about-bio__contact-link"><span>✉️</span> FutureMDPrep@gmail.com</a>
              <a href="tel:+19294839597" className="about-bio__contact-link"><span>📞</span> (929) 483-9597</a>
              <Link to="/contact" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}>Book a Session</Link>
            </div>
          </div>
          <div className="about-bio__content">
            <span className="eyebrow">Meet Ishani R</span>
            <h2>Founder &amp; Lead Tutor</h2>
            <p>Ishani founded FutureMD Prep to fill a gap she saw in medical education: students need more than practice tests. They need someone who truly understands the journey.</p>
            <p>With a <strong>523 MCAT (100th percentile)</strong> and <strong>34 ACT (99th percentile)</strong>, she's been exactly where you are — and knows what it takes to get where you want to go. She is an admitted MD candidate.</p>
            <p>Ishani holds a <strong>B.S. in Chemistry</strong> and a <strong>B.S. in Biochemistry</strong> from Oklahoma State University, alongside a Premedical Sciences Certificate and minors in Neuroscience, Psychology, Biology, and Biostatistics, with advanced coursework in Medical Statistics, Bayesian Statistics, and Genomic and Biomedical Informatics.</p>
            <p>With <strong>7+ years of experience</strong> tutoring students from middle school through graduate level, her students consistently see dramatic results — many achieving <strong>20+ point improvements</strong> — thanks to her personalized, learning-style-driven approach that builds both skill and confidence.</p>
            <div className="about-bio__quote">
              <p>"Students need more than practice tests. They need someone who truly understands the journey — and I've been exactly where you are."</p>
              <span>— Ishani R, Founder of FutureMD Prep</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--blue-light">
        <div className="container">
          <div className="section-header"><span className="eyebrow">Credentials</span><h2>Qualifications You Can Trust</h2></div>
          <div className="grid-3 credentials-grid">
            {CREDENTIALS.map(c => (<div key={c.label} className="credential-card card"><div className="credential-card__icon">{c.icon}</div><div className="credential-card__label">{c.label}</div><div className="credential-card__sub">{c.sub}</div></div>))}
          </div>
          <div className="credentials-detail">
            <div className="credentials-detail__col"><h3>Minors</h3><ul className="check-list"><li>Neuroscience</li><li>Psychology</li><li>Biology</li><li>Biostatistics</li></ul></div>
            <div className="credentials-detail__col"><h3>Advanced Coursework</h3><ul className="check-list"><li>Medical Statistics</li><li>Bayesian Statistics</li><li>Genomic &amp; Biomedical Informatics</li><li>Premedical Sciences Certificate</li></ul></div>
            <div className="credentials-detail__col"><h3>Subjects Taught</h3><ul className="check-list"><li>Chemistry (all levels)</li><li>Biochemistry &amp; Molecular Biology</li><li>Biology (Cell, Genetics, Ecology)</li><li>Physics</li><li>Mathematics (Algebra → Calculus)</li></ul></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header"><span className="eyebrow">Teaching Philosophy</span><h2>Personalized Learning That Adapts to You</h2><p>Every student learns differently. FutureMD Prep focuses on understanding your strengths, identifying gaps, and building a study plan that actually works for you.</p></div>
          <div className="approach-grid">
            {[
              { icon: '🎯', title: 'Diagnostic First', desc: 'Every engagement starts with understanding where you are — your strengths, gaps, and learning style.' },
              { icon: '🗺️', title: 'Custom Study Plan', desc: 'A personalized roadmap built around your goals, timeline, and the way you learn best.' },
              { icon: '🔄', title: 'Adaptive Instruction', desc: "Sessions evolve based on your progress. If something isn't clicking, we find a new approach." },
              { icon: '📈', title: 'Measurable Progress', desc: "Regular check-ins and score tracking so you can see exactly how far you've come." },
              { icon: '💬', title: 'Real-Time Feedback', desc: 'Immediate, honest feedback during every session — not just at the end of a test.' },
              { icon: '🤝', title: 'Ongoing Support', desc: 'Access between sessions for questions, encouragement, and schedule adjustments.' },
            ].map(a => (<div key={a.title} className="approach-item card"><div className="approach-item__icon">{a.icon}</div><h3 className="approach-item__title">{a.title}</h3><p className="approach-item__desc">{a.desc}</p></div>))}
          </div>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <div className="section-header"><span className="eyebrow">FAQ</span><h2>Got Questions? We've Got Answers.</h2></div>
          <div className="faq-list">
            {FAQ.map((item, i) => (
              <div key={i} className={`faq-item${openFaq === i ? ' faq-item--open' : ''}`}>
                <button className="faq-item__question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{item.q}</span><span className="faq-item__icon">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <div className="faq-item__answer">{item.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--blue">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.75rem,3vw,2.25rem)', marginBottom: '1rem' }}>Ready to Work with Ishani?</h2>
          <p style={{ color: 'var(--blue-100)', marginBottom: '2rem', maxWidth: '520px', margin: '0 auto 2rem' }}>Schedule your first session and start building the skills and confidence you need to succeed.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-white btn-lg">Book a Consultation</Link>
            <a href="tel:+19294839597" className="btn btn-outline-white btn-lg">Call (929) 483-9597</a>
          </div>
        </div>
      </section>
    </div>
  )
}

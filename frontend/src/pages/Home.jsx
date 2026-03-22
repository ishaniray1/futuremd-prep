import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const SERVICES = [
  { icon: '🧬', title: 'MCAT Preparation', desc: 'Targeted coaching to build your science foundation and clinical reasoning skills. Ishani scored 523 (100th percentile).', link: '/test-prep' },
  { icon: '📝', title: 'ACT & SAT Prep', desc: 'Strategic test-taking techniques and content review to maximize your composite score.', link: '/test-prep' },
  { icon: '🎓', title: 'GRE & Graduate Exams', desc: 'Comprehensive GRE coaching including quantitative reasoning, verbal, and analytical writing support.', link: '/test-prep' },
  { icon: '📚', title: 'Academic Tutoring', desc: 'Personalized STEM instruction for middle school through graduate level — chemistry, biology, physics, math, and more.', link: '/tutoring' },
  { icon: '🏥', title: 'MD/PhD Applications', desc: 'End-to-end guidance for MD, MD/PhD, and PhD applications including personal statements, essays, and interview prep.', link: '/applications' },
  { icon: '📊', title: 'Practice Tests & Analytics', desc: 'Full-length exams with detailed score breakdowns and targeted improvement plans.', link: '/test-prep' },
]

const TESTIMONIALS = [
  { quote: "The MCAT prep was thorough and personalized. I went from struggling with organic chemistry to scoring in the 90th percentile. The tutoring made the difference in my med school acceptance.", name: 'Jordan M.', role: 'Medical School Student' },
  { quote: "The personal statement editing transformed my application. Ishani helped me tell my story authentically and highlight what makes me unique. I got into my dream MD/PhD program.", name: 'Alex T.', role: 'MD/PhD Program Candidate' },
  { quote: "I improved my SAT score by 250 points in three months. The structured approach and clear explanations made complex topics manageable. FutureMD Prep actually made test prep feel less overwhelming.", name: 'Morgan K.', role: 'College Applicant' },
  { quote: "The GRE tutoring was exactly what I needed. Ishani breaks down the math and verbal sections in ways that actually stick. My score jumped 40 points higher than my practice tests.", name: 'Casey R.', role: 'Graduate Program Applicant' },
  { quote: "The ACT prep sessions were focused and efficient. My composite score went from 28 to 34. Having someone who understood my learning style made all the difference.", name: 'Sam P.', role: 'High School Student' },
  { quote: "Beyond test prep, Ishani's mentoring helped me prepare for med school interviews and navigate the entire application process. The guidance was invaluable and personalized to my goals.", name: 'Riley N.', role: 'Medical School Applicant' },
]

const STATS = [
  { value: '7+', label: 'Years tutoring experience' },
  { value: '523', label: 'MCAT score (100th percentile)' },
  { value: '34', label: 'ACT score (99th percentile)' },
  { value: '20+', label: 'Avg. point improvement' },
]

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const prev = () => setActiveTestimonial(i => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setActiveTestimonial(i => (i + 1) % TESTIMONIALS.length)

  return (
    <div className="home">
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <div className="badge hero__badge"><span>⚕</span> Trusted by pre-med &amp; graduate students nationwide</div>
            <h1 className="hero__title">Master the MCAT, ACT, SAT &amp; More with <span className="hero__title-accent">Proven Strategies</span></h1>
            <p className="hero__subtitle">FutureMD Prep delivers personalized test preparation and academic tutoring to help you achieve top scores and get into the program you want — guided by Ishani R, a 523 MCAT scorer and admitted MD candidate.</p>
            <div className="hero__actions">
              <Link to="/contact" className="btn btn-primary btn-lg">Book a Free Consultation</Link>
              <Link to="/test-prep" className="btn btn-outline btn-lg">Explore Services</Link>
            </div>
            <div className="hero__trust">
              <span>✓ Personalized 1-on-1 sessions</span>
              <span>✓ Flexible scheduling</span>
              <span>✓ Results-driven approach</span>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__card-stack">
              <div className="hero__stat-card hero__stat-card--1"><div className="hero__stat-value">523</div><div className="hero__stat-label">MCAT Score</div><div className="hero__stat-sub">100th Percentile</div></div>
              <div className="hero__stat-card hero__stat-card--2"><div className="hero__stat-value">34</div><div className="hero__stat-label">ACT Score</div><div className="hero__stat-sub">99th Percentile</div></div>
              <div className="hero__stat-card hero__stat-card--3"><div className="hero__stat-value">7+</div><div className="hero__stat-label">Years Experience</div><div className="hero__stat-sub">Middle school → Grad</div></div>
              <div className="hero__center-badge"><span className="hero__center-icon">⚕</span><span>FutureMD Prep</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-bar">
        <div className="container stats-bar__inner">
          {STATS.map(s => (<div key={s.label} className="stats-bar__item"><div className="stats-bar__value">{s.value}</div><div className="stats-bar__label">{s.label}</div></div>))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header"><span className="eyebrow">What We Offer</span><h2>Comprehensive Prep for Every Stage</h2><p>From standardized tests to medical school applications, FutureMD Prep covers every step of your academic journey.</p></div>
          <div className="grid-3 services-grid">
            {SERVICES.map(s => (
              <Link to={s.link} key={s.title} className="service-card card">
                <div className="service-card__icon">{s.icon}</div>
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__desc">{s.desc}</p>
                <span className="service-card__cta">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--blue-light">
        <div className="container">
          <div className="section-header"><span className="eyebrow">The Process</span><h2>How FutureMD Prep Works</h2><p>A simple, structured process designed to get you results fast.</p></div>
          <div className="steps-grid">
            {[
              { num: '01', title: 'Book a Free Consultation', desc: "Tell us your goals, timeline, and target score. We'll map out a plan together." },
              { num: '02', title: 'Get Your Custom Study Plan', desc: 'Receive a personalized roadmap built around your diagnostic results and schedule.' },
              { num: '03', title: 'Work 1-on-1 with Ishani', desc: 'Focused sessions with real-time feedback, practice problems, and strategy coaching.' },
              { num: '04', title: 'Hit Your Target Score', desc: 'Track measurable progress and walk into test day with confidence.' },
            ].map(step => (
              <div key={step.num} className="step-card">
                <div className="step-card__num">{step.num}</div>
                <h3 className="step-card__title">{step.title}</h3>
                <p className="step-card__desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-teaser">
          <div className="about-teaser__content">
            <span className="eyebrow">Meet Your Tutor</span>
            <h2>Guided by Someone Who's Been There</h2>
            <p>Ishani R founded FutureMD Prep after scoring 523 on the MCAT (100th percentile) and 34 on the ACT (99th percentile). As an admitted MD candidate with a B.S. in Chemistry and Biochemistry from Oklahoma State University, she brings 7+ years of tutoring experience and a deep understanding of what it takes to succeed.</p>
            <ul className="check-list" style={{ marginTop: '1.25rem' }}>
              <li>523 MCAT — 100th percentile</li>
              <li>34 ACT — 99th percentile</li>
              <li>B.S. Chemistry &amp; Biochemistry, Oklahoma State University</li>
              <li>Minors in Neuroscience, Psychology, Biology &amp; Biostatistics</li>
              <li>7+ years tutoring middle school through graduate level</li>
            </ul>
            <Link to="/about" className="btn btn-primary" style={{ marginTop: '1.75rem' }}>Learn More About Ishani</Link>
          </div>
          <div className="about-teaser__visual">
            <div className="about-teaser__photo-placeholder"><span className="about-teaser__initials">IR</span><p className="about-teaser__photo-note">Add your photo here</p></div>
            <div className="about-teaser__quote"><p>"Students need more than practice tests. They need someone who truly understands the journey."</p><span>— Ishani R, Founder</span></div>
          </div>
        </div>
      </section>

      <section className="section section--blue">
        <div className="container">
          <div className="section-header"><span className="eyebrow">Student Success</span><h2>Real Results from Real Students</h2><p>See how FutureMD Prep students have improved their scores and gotten into their dream programs.</p></div>
          <div className="testimonial-carousel">
            <div className="testimonial-card">
              <div className="testimonial-card__stars">★★★★★</div>
              <p className="testimonial-card__quote">"{TESTIMONIALS[activeTestimonial].quote}"</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">{TESTIMONIALS[activeTestimonial].name.charAt(0)}</div>
                <div><div className="testimonial-card__name">{TESTIMONIALS[activeTestimonial].name}</div><div className="testimonial-card__role">{TESTIMONIALS[activeTestimonial].role}</div></div>
              </div>
            </div>
            <div className="testimonial-controls">
              <button className="testimonial-btn" onClick={prev} aria-label="Previous">‹</button>
              <div className="testimonial-dots">{TESTIMONIALS.map((_, i) => (<button key={i} className={`testimonial-dot${i === activeTestimonial ? ' active' : ''}`} onClick={() => setActiveTestimonial(i)} />))}</div>
              <button className="testimonial-btn" onClick={next} aria-label="Next">›</button>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header"><span className="eyebrow">Pricing</span><h2>Simple, Transparent Pricing</h2><p>Choose the plan that fits your goals and budget. No hidden fees.</p></div>
          <div className="pricing-grid">
            <div className="pricing-card card">
              <div className="pricing-card__header"><h3>Group Sessions</h3><div className="pricing-card__price"><span className="pricing-card__amount">$35</span><span className="pricing-card__period">/ session</span></div><p>Up to 6 students per session</p></div>
              <ul className="check-list"><li>Structured curriculum for all test sections</li><li>Full-length practice exams with review</li><li>Peer learning &amp; collaborative problem-solving</li><li>Access to study materials &amp; guides</li><li>Email support between sessions</li></ul>
              <Link to="/contact" className="btn btn-outline" style={{ marginTop: '1.5rem', width: '100%', justifyContent: 'center' }}>Book Group Session</Link>
            </div>
            <div className="pricing-card pricing-card--featured card">
              <div className="pricing-card__badge">Most Popular</div>
              <div className="pricing-card__header"><h3>1-on-1 Tutoring</h3><div className="pricing-card__price"><span className="pricing-card__amount">$45–65</span><span className="pricing-card__period">/ session</span></div><p>Fully personalized instruction</p></div>
              <ul className="check-list"><li>Adaptive learning matched to your pace</li><li>Real-time feedback &amp; strategy coaching</li><li>Practice materials &amp; study guides</li><li>Progress tracking between sessions</li><li>Direct access to schedule changes</li><li>MCAT, ACT, SAT, GRE &amp; academic subjects</li></ul>
              <Link to="/contact" className="btn btn-primary" style={{ marginTop: '1.5rem', width: '100%', justifyContent: 'center' }}>Book 1-on-1 Session</Link>
            </div>
            <div className="pricing-card card">
              <div className="pricing-card__header"><h3>Application Support</h3><div className="pricing-card__price"><span className="pricing-card__amount">Custom</span><span className="pricing-card__period">/ package</span></div><p>MD, MD/PhD &amp; PhD applications</p></div>
              <ul className="check-list"><li>Personal statement brainstorming &amp; drafting</li><li>Essay editing &amp; revision feedback</li><li>Application strategy &amp; timeline planning</li><li>Interview preparation &amp; practice</li><li>Program research guidance</li><li>Ongoing mentorship throughout the process</li></ul>
              <Link to="/contact" className="btn btn-outline" style={{ marginTop: '1.5rem', width: '100%', justifyContent: 'center' }}>Schedule Consultation</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <div><h2>Ready to start your prep journey?</h2><p>Contact FutureMD Prep to schedule your consultation and begin working toward your goals.</p></div>
          <div className="cta-banner__actions">
            <Link to="/contact" className="btn btn-white btn-lg">Book a Free Consultation</Link>
            <a href="tel:+19294839597" className="btn btn-outline-white btn-lg">Call (929) 483-9597</a>
          </div>
        </div>
      </section>
    </div>
  )
}

import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Resources.css'

const CATEGORIES = ['All', 'MCAT', 'ACT/SAT', 'GRE', 'Applications', 'Study Tips']

const RESOURCES = [
  { category: 'MCAT', type: 'Guide', icon: '📋', title: 'MCAT Study Schedule: 3-Month Plan', desc: 'A week-by-week breakdown of how to structure your MCAT prep over 3 months, from diagnostic to test day.', tag: 'Free', link: '/contact', linkLabel: 'Get the Guide' },
  { category: 'MCAT', type: 'Guide', icon: '🔬', title: 'MCAT Science Content Checklist', desc: 'A comprehensive checklist of all science topics tested on the MCAT — use it to track your content review progress.', tag: 'Free', link: '/contact', linkLabel: 'Download Checklist' },
  { category: 'MCAT', type: 'Tips', icon: '🧠', title: 'CARS Strategy: How to Approach Every Passage', desc: "Ishani's proven approach to the Critical Analysis and Reasoning Skills section — the section most students struggle with.", tag: 'Free', link: '/contact', linkLabel: 'Read the Guide' },
  { category: 'ACT/SAT', type: 'Guide', icon: '📐', title: 'SAT Math: Top 20 Concepts to Master', desc: 'The 20 most frequently tested math concepts on the SAT, with examples and practice strategies for each.', tag: 'Free', link: '/contact', linkLabel: 'Get the Guide' },
  { category: 'ACT/SAT', type: 'Tips', icon: '✏️', title: 'ACT English: Grammar Rules That Actually Matter', desc: 'A focused review of the grammar and punctuation rules that appear most often on the ACT English section.', tag: 'Free', link: '/contact', linkLabel: 'Read the Guide' },
  { category: 'GRE', type: 'Guide', icon: '📊', title: 'GRE Quant: Formulas & Shortcuts Cheat Sheet', desc: 'Every formula and shortcut you need for GRE Quantitative Reasoning, organized by topic.', tag: 'Free', link: '/contact', linkLabel: 'Download Cheat Sheet' },
  { category: 'Applications', type: 'Guide', icon: '✍️', title: 'How to Write a Compelling Medical School Personal Statement', desc: "Ishani's step-by-step framework for crafting a personal statement that stands out — from brainstorming to final draft.", tag: 'Free', link: '/contact', linkLabel: 'Read the Guide' },
  { category: 'Applications', type: 'Tips', icon: '🎤', title: 'MMI Interview Prep: Common Questions & How to Answer Them', desc: 'A guide to the Multiple Mini Interview format with sample questions, frameworks, and practice tips.', tag: 'Free', link: '/contact', linkLabel: 'Get the Guide' },
  { category: 'Study Tips', type: 'Tips', icon: '⏰', title: 'Active Recall vs. Passive Review: What the Research Says', desc: 'Why active recall is the most effective study technique and how to implement it in your test prep routine.', tag: 'Free', link: '/contact', linkLabel: 'Read the Article' },
  { category: 'Study Tips', type: 'Tips', icon: '🗓️', title: "How to Build a Study Schedule You'll Actually Stick To", desc: "Practical advice on creating a realistic, sustainable study schedule — whether you're prepping for the MCAT or finals.", tag: 'Free', link: '/contact', linkLabel: 'Read the Article' },
]

export default function Resources() {
  const [activeCategory, setActiveCategory] = useState('All')
  const filtered = activeCategory === 'All' ? RESOURCES : RESOURCES.filter(r => r.category === activeCategory)

  return (
    <div className="resources-page">
      <section className="page-hero">
        <div className="container">
          <span className="badge" style={{ background: 'rgba(255,255,255,.15)', color: '#fff', marginBottom: '1rem' }}>Resources</span>
          <h1>Free Study Resources &amp; Guides</h1>
          <p>Curated study materials, guides, and tips from Ishani to help you prepare smarter — whether you're working with FutureMD Prep or studying on your own.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="resources-filter">
            {CATEGORIES.map(cat => (<button key={cat} className={`resources-filter__btn${activeCategory === cat ? ' active' : ''}`} onClick={() => setActiveCategory(cat)}>{cat}</button>))}
          </div>
          <div className="grid-3 resources-grid">
            {filtered.map(r => (
              <div key={r.title} className="resource-card card">
                <div className="resource-card__top"><div className="resource-card__icon">{r.icon}</div><div className="resource-card__meta"><span className="resource-card__category">{r.category}</span><span className="resource-card__type">{r.type}</span></div></div>
                <h3 className="resource-card__title">{r.title}</h3>
                <p className="resource-card__desc">{r.desc}</p>
                <div className="resource-card__footer"><span className="badge resource-card__tag">{r.tag}</span><Link to={r.link} className="resource-card__link">{r.linkLabel} →</Link></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--blue-light">
        <div className="container resources-cta">
          <div className="resources-cta__content">
            <span className="eyebrow">Stay Updated</span>
            <h2>Want More Resources &amp; Study Tips?</h2>
            <p>Reach out to get personalized study materials, practice problems, and resources tailored to your specific test and goals.</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
              <Link to="/contact" className="btn btn-primary btn-lg">Contact Ishani</Link>
              <a href="mailto:FutureMDPrep@gmail.com" className="btn btn-outline btn-lg">Email Directly</a>
            </div>
          </div>
          <div className="resources-cta__card card">
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📬</div>
            <h3>Get Personalized Resources</h3>
            <p style={{ color: 'var(--gray-500)', fontSize: '.9rem', marginBottom: '1.25rem' }}>Tell Ishani what you're studying and she'll send you targeted materials for your specific test and weak areas.</p>
            <Link to="/contact" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Request Resources</Link>
          </div>
        </div>
      </section>

      <section className="section section--blue">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.75rem,3vw,2.25rem)', marginBottom: '1rem' }}>Ready for Personalized Prep?</h2>
          <p style={{ color: 'var(--blue-100)', marginBottom: '2rem', maxWidth: '520px', margin: '0 auto 2rem' }}>Free resources are a great start — but nothing beats working 1-on-1 with Ishani to build a plan tailored to your goals.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/test-prep" className="btn btn-white btn-lg">Explore Test Prep</Link>
            <Link to="/contact" className="btn btn-outline-white btn-lg">Book a Consultation</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

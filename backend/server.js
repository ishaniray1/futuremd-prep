require('dotenv').config()
const express = require('express')
const cors = require('cors')
const Database = require('better-sqlite3')
const Stripe = require('stripe')
const path = require('path')
const fs = require('fs')

const app = express()
const PORT = process.env.PORT || 3001
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173'
const stripe = Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder')

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'data', 'futuremd.db')
const dataDir = path.dirname(DB_PATH)
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true })

const db = new Database(DB_PATH)
db.exec(`
  CREATE TABLE IF NOT EXISTS contact_submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT,
    service TEXT, message TEXT NOT NULL, hear_about TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    stripe_session_id TEXT UNIQUE, service_id TEXT, service_label TEXT,
    customer_name TEXT, customer_email TEXT, customer_phone TEXT,
    notes TEXT, preferred_date TEXT, amount_total INTEGER,
    payment_status TEXT DEFAULT 'pending',
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );
`)
console.log('✅ Database ready at', DB_PATH)

app.use(cors({ origin: [FRONTEND_URL, 'http://localhost:5173', 'http://localhost:4173'], credentials: true }))
app.use(express.json())

const SERVICE_CATALOG = {
  tutoring_1on1_single:  { label: '1-on-1 Tutoring — Single Session',       amount: 5500,  currency: 'usd' },
  tutoring_1on1_4pack:   { label: '1-on-1 Tutoring — 4-Session Pack',        amount: 20000, currency: 'usd' },
  tutoring_1on1_8pack:   { label: '1-on-1 Tutoring — 8-Session Pack',        amount: 38000, currency: 'usd' },
  group_session:         { label: 'Group Session',                            amount: 3500,  currency: 'usd' },
  application_consult:   { label: 'Application Support — Initial Consultation', amount: 7500, currency: 'usd' },
  mcat_prep_package:     { label: 'MCAT Prep Package — 10 Sessions',          amount: 45000, currency: 'usd' },
}

app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }))

app.post('/api/contact', (req, res) => {
  try {
    const { name, email, phone, service, message, hearAbout } = req.body
    if (!name || !email || !message) return res.status(400).json({ error: 'Name, email, and message are required.' })
    const result = db.prepare('INSERT INTO contact_submissions (name, email, phone, service, message, hear_about) VALUES (?, ?, ?, ?, ?, ?)').run(name, email, phone || null, service || null, message, hearAbout || null)
    console.log(`📬 Contact from ${name} <${email}> (ID: ${result.lastInsertRowid})`)
    res.json({ success: true, id: result.lastInsertRowid })
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to save submission.' }) }
})

app.get('/api/submissions', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM contact_submissions ORDER BY created_at DESC').all()
    res.json({ submissions: rows, count: rows.length })
  } catch (err) { res.status(500).json({ error: 'Failed to fetch submissions.' }) }
})

app.get('/api/bookings', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM bookings ORDER BY created_at DESC').all()
    res.json({ bookings: rows, count: rows.length })
  } catch (err) { res.status(500).json({ error: 'Failed to fetch bookings.' }) }
})

app.post('/api/create-checkout-session', async (req, res) => {
  try {
    const { serviceId, serviceLabel, customerName, customerEmail, customerPhone, notes, preferredDate } = req.body
    const service = SERVICE_CATALOG[serviceId]
    if (!service) return res.status(400).json({ error: 'Invalid service selected.' })

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer_email: customerEmail,
      line_items: [{ price_data: { currency: service.currency, product_data: { name: service.label, description: `FutureMD Prep — ${service.label}` }, unit_amount: service.amount }, quantity: 1 }],
      metadata: { service_id: serviceId, customer_name: customerName, customer_phone: customerPhone || '', notes: notes || '', preferred_date: preferredDate || '' },
      success_url: `${FRONTEND_URL}/booking-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${FRONTEND_URL}/booking-cancel`,
    })

    db.prepare('INSERT INTO bookings (stripe_session_id, service_id, service_label, customer_name, customer_email, customer_phone, notes, preferred_date, amount_total, payment_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, \'pending\')').run(session.id, serviceId, service.label, customerName, customerEmail, customerPhone || null, notes || null, preferredDate || null, service.amount)
    console.log(`💳 Checkout: ${session.id} — ${customerName} — ${service.label}`)
    res.json({ url: session.url })
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to create checkout session.' }) }
})

app.post('/api/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const sig = req.headers['stripe-signature']
  let event
  try { event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET) }
  catch (err) { return res.status(400).send(`Webhook Error: ${err.message}`) }
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    db.prepare("UPDATE bookings SET payment_status = 'paid', updated_at = datetime('now') WHERE stripe_session_id = ?").run(session.id)
    console.log(`✅ Payment confirmed: ${session.id}`)
  }
  res.json({ received: true })
})

app.listen(PORT, () => console.log(`\n🚀 Backend running on http://localhost:${PORT}\n   Frontend: ${FRONTEND_URL}\n   DB: ${DB_PATH}\n`))

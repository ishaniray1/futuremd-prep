# FutureMD Prep — Deployment Guide

## Architecture
- Frontend (React/Vite) → Vercel (free)
- Backend (Node/Express) → Railway (free tier)
- Database (SQLite) → stored on Railway
- Payments → Stripe (free, ~2.9% + 30¢ per transaction)

---

## Step 1: Set Up Stripe
1. Go to stripe.com → create a free account
2. Go to Developers → API Keys → copy your Secret key (sk_test_... for testing)
3. Later: Developers → Webhooks → Add endpoint → URL: https://YOUR-RAILWAY-APP.railway.app/api/webhook → Event: checkout.session.completed → copy Signing secret

---

## Step 2: Deploy Backend to Railway
1. Go to railway.app → sign up with GitHub
2. New Project → Deploy from GitHub repo → select futuremd-prep
3. Set Root Directory to: backend
4. Set Start Command to: node server.js
5. Add Environment Variables:
   - STRIPE_SECRET_KEY = sk_live_... (or sk_test_... for testing)
   - STRIPE_WEBHOOK_SECRET = whsec_...
   - FRONTEND_URL = https://your-site.vercel.app (add after Vercel deploy)
   - PORT = 3001
6. Railway gives you a URL like: https://futuremd-prep-backend.railway.app

---

## Step 3: Update vercel.json
In frontend/vercel.json, replace YOUR-RAILWAY-APP with your actual Railway URL.

---

## Step 4: Deploy Frontend to Vercel
1. Go to vercel.com → sign up with GitHub
2. New Project → Import futuremd-prep repo
3. Set Root Directory to: frontend
4. Click Deploy
5. You get a URL like: https://futuremd-prep.vercel.app
6. Go back to Railway → update FRONTEND_URL to this Vercel URL → redeploy

---

## Step 5: Test Payments
Use Stripe test card: 4242 4242 4242 4242, any future date, any CVC
When ready for real payments: switch Stripe to Live mode and update STRIPE_SECRET_KEY in Railway.

---

## View Your Data
- Contact submissions: https://YOUR-RAILWAY-APP.railway.app/api/submissions
- Bookings: https://YOUR-RAILWAY-APP.railway.app/api/bookings

---

## Local Development
Terminal 1 (backend):
  cd backend && npm install && cp .env.example .env
  (edit .env with your Stripe test key)
  npm run dev

Terminal 2 (frontend):
  cd frontend && npm install && npm run dev
  Open http://localhost:5173

---

## Adding Your Photo
Replace the placeholder in About.jsx and Home.jsx:
  <img src="/ishani-photo.jpg" alt="Ishani R" style={{ width: '100%', borderRadius: 'var(--radius-lg)' }} />
Add your photo to: frontend/public/ishani-photo.jpg

---

## Cost Summary
- Vercel: Free
- Railway: Free ($5/mo credit)
- Stripe: Free (2.9% + $0.30 per transaction)
- Total: $0/month

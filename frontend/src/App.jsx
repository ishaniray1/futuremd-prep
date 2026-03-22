import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import TestPrep from './pages/TestPrep'
import Tutoring from './pages/Tutoring'
import Applications from './pages/Applications'
import About from './pages/About'
import Contact from './pages/Contact'
import Resources from './pages/Resources'
import BookingSuccess from './pages/BookingSuccess'
import BookingCancel from './pages/BookingCancel'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/test-prep" element={<TestPrep />} />
          <Route path="/tutoring" element={<Tutoring />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/booking-success" element={<BookingSuccess />} />
          <Route path="/booking-cancel" element={<BookingCancel />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

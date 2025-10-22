import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

export default function App() {
  // top-level state: whether intro completed
  const [introRevealed, setIntroRevealed] = useState(false)
  const navigate = useNavigate()

  // callback passed to Intro to notify it's done
  const handleIntroComplete = () => {
    setIntroRevealed(true)
    // navigate to / (index) is already intro - but we can route to /about
    // small delay so animation can finish
    setTimeout(() => navigate('/about'), 220)
  }

  return (
    <div className="app-root">
      {/* We keep the router Outlet - Introduction is index route */}
      <Outlet context={{ introRevealed, onIntroComplete: handleIntroComplete }} />
      {/* If you want a global nav that only shows after reveal, implement here */}
      <AnimatePresence>
      {introRevealed && (
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="global-nav"
        >
          <a href="/about">About</a>
          {/* add other nav links later */}
        </motion.nav>
      )}
      </AnimatePresence>
    </div>
  )
}

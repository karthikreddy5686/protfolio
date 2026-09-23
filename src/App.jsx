import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ClientMarquee from './components/ClientMarquee'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServicesSection'
import AchievementsSection from './components/AchievementsSection'
import ContactSection from './components/ContactSection'
import ClientsSection from './components/ClientsSection'
import Footer from './components/Footer'
import QuickContactDock from './components/QuickContactDock'
import LegalModal from './components/LegalModal'

export default function App() {
  const [legalModalTab, setLegalModalTab] = useState(null)

  // Listen for hash changes (e.g. #privacy, #terms) or initial URL load
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash.toLowerCase()
      if (hash === '#privacy' || hash === '#privacypolicy') {
        setLegalModalTab('privacy')
      } else if (hash === '#terms' || hash === '#termsofservice' || hash === '#termsandconditions') {
        setLegalModalTab('terms')
      }
    }

    checkHash()
    window.addEventListener('hashchange', checkHash)
    return () => window.removeEventListener('hashchange', checkHash)
  }, [])

  const handleOpenLegal = (tab) => {
    setLegalModalTab(tab)
    window.history.replaceState(null, '', `#${tab}`)
  }

  const handleCloseLegal = () => {
    setLegalModalTab(null)
    if (window.location.hash === '#privacy' || window.location.hash === '#terms') {
      window.history.replaceState(null, '', window.location.pathname)
    }
  }

  return (
    <div className="relative min-h-screen bg-white text-neutral-950 font-sans selection:bg-neutral-950 selection:text-white">
      {/* Header */}
      <Navbar />

      {/* Main Page Layout */}
      <main id="main-content" className="relative z-10">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Modern Technologies Stack Marquee */}
        <ClientMarquee />

        {/* 3. About Us & Strategic Pillars Section */}
        <AboutSection />

        {/* 4. Core Capabilities & Services Section */}
        <ServicesSection />

        {/* 5. Achievements & Industry Recognitions (Black Background) */}
        <AchievementsSection />

        {/* 5. Client Intake Form (Matching & Syncing to Google Forms) */}
        <ContactSection />

        {/* 6. Our Clients Grid (Continuous Scroller) */}
        <ClientsSection />
      </main>

      {/* Clean Editorial Footer */}
      <Footer onOpenLegal={handleOpenLegal} />

      {/* Quick Action Dock */}
      <QuickContactDock />

      {/* Privacy Policy & Terms of Service Modal */}
      {legalModalTab && (
        <LegalModal
          activeTab={legalModalTab}
          onClose={handleCloseLegal}
          onTabChange={(tab) => {
            setLegalModalTab(tab)
            window.history.replaceState(null, '', `#${tab}`)
          }}
        />
      )}
    </div>
  )
}

import React from 'react'
import { MapPin } from 'lucide-react'
import { soundFx } from '../utils/audio'

export default function Footer({ onOpenLegal }) {
  return (
    <footer className="bg-white text-neutral-900 py-10 md:py-12 px-4 sm:px-6 md:px-12 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand & Location */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
          <img
            src="/logo.png"
            alt="REACT J CONNECT"
            className="h-9 sm:h-10 w-auto object-contain"
          />
          <span className="text-neutral-300 hidden sm:inline">|</span>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-neutral-50 border border-neutral-200 text-neutral-700">
            <MapPin className="w-3.5 h-3.5 text-[#ea580c] shrink-0" />
            <span className="text-xs font-mono font-semibold text-neutral-800">
              Bangalore, India
            </span>
          </div>
        </div>

        {/* Clean Navigation */}
        <nav className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 sm:gap-x-7 gap-y-2 text-xs font-semibold text-neutral-600">
          <a href="#home" onClick={() => soundFx.playClick()} className="hover:text-[#ea580c] transition-colors">
            Home
          </a>
          <a href="#about" onClick={() => soundFx.playClick()} className="hover:text-[#ea580c] transition-colors">
            About Us
          </a>
          <a href="#contact" onClick={() => soundFx.playClick()} className="hover:text-[#ea580c] transition-colors">
            Contact
          </a>
          <button
            type="button"
            onClick={() => {
              soundFx.playClick()
              if (onOpenLegal) onOpenLegal('terms')
            }}
            className="hover:text-[#ea580c] transition-colors cursor-pointer interactive"
          >
            Terms &amp; Conditions
          </button>
          <button
            type="button"
            onClick={() => {
              soundFx.playClick()
              if (onOpenLegal) onOpenLegal('privacy')
            }}
            className="hover:text-[#ea580c] transition-colors cursor-pointer interactive"
          >
            Privacy Policy
          </button>
        </nav>

        {/* Copyright */}
        <div className="text-xs font-mono text-neutral-400 text-center md:text-right">
          © {new Date().getFullYear()} reactj. All rights reserved.
        </div>

      </div>
    </footer>
  )
}

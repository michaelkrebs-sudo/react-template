/**
 * FILE: src/components/Header.tsx
 * DESCRIPTION: Navigation header component for professional consulting business website
 * PURPOSE: Displays company branding (logo), navigation links, language selector, and login button.
 *          Responsive design with mobile menu for small screens.
 * DEPENDENCIES:
 *   - React (useState hook)
 *   - lucide-react (User, Menu icons)
 *   - LanguageSelector component (@/components/LanguageSelector)
 *   - Tailwind CSS for styling
 * FEATURES:
 *   - Company branding with logo
 *   - Responsive navigation (desktop menu and mobile hamburger)
 *   - Language selector for EN/DE/ES
 *   - Login and Get Started buttons
 *   - Mobile menu toggle
 * LAST MODIFIED: 2026-01-06
 * MODIFIED BY: Consulting Business Implementation
 */

'use client'

import { User, Menu } from 'lucide-react'
import { useState } from 'react'
import LanguageSelector from './LanguageSelector'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-xl sm:text-2xl font-bold text-slate-900 flex-shrink-0">
          Nexachron
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 lg:gap-8">
          <a href="#" className="text-sm lg:text-base text-slate-600 hover:text-slate-900 transition">Features</a>
          <a href="#" className="text-sm lg:text-base text-slate-600 hover:text-slate-900 transition">Pricing</a>
          <a href="#" className="text-sm lg:text-base text-slate-600 hover:text-slate-900 transition">About</a>
          <a href="#" className="text-sm lg:text-base text-slate-600 hover:text-slate-900 transition">Contact</a>
        </nav>

        {/* Right Side - Language & Sign In */}
        <div className="flex gap-2 sm:gap-3 items-center">
          <div className="hidden sm:block">
            <LanguageSelector />
          </div>
          <button className="p-2 text-slate-900 hover:bg-slate-100 rounded-lg transition-colors" title="Sign In">
            <User size={24} />
          </button>
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            title="Menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200">
          <nav className="px-4 py-4 flex flex-col gap-3">
            <a href="#" className="text-slate-600 hover:text-slate-900 py-2 transition">Features</a>
            <a href="#" className="text-slate-600 hover:text-slate-900 py-2 transition">Pricing</a>
            <a href="#" className="text-slate-600 hover:text-slate-900 py-2 transition">About</a>
            <a href="#" className="text-slate-600 hover:text-slate-900 py-2 transition">Contact</a>
            <div className="border-t border-slate-200 pt-3 mt-3 sm:hidden">
              <LanguageSelector />
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

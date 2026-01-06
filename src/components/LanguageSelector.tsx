'use client'

import React, { useState } from 'react'
import { useLanguage, type Language } from '@/i18n/useLanguage'
import { SUPPORTED_LANGUAGES } from '@/i18n/i18n'

/**
 * FILE: src/components/LanguageSelector.tsx
 * DESCRIPTION: Language selection dropdown menu component
 * FUNCTION: Allows users to switch between supported languages
 * USED IN: Header component
 * DEPENDENCIES:
 *   - React (useState, useRef, useEffect)
 *   - useLanguage hook
 *   - i18n.ts functions
 * LAST MODIFIED: 2026-01-06
 */

const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  de: 'Deutsch',
  es: 'Español',
}

export default function LanguageSelector() {
  const { language, changeLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)
  const dropdownRef = React.useRef<HTMLDivElement>(null)

  // Only render interactive content after hydration
  React.useEffect(() => {
    setIsHydrated(true)
  }, [])

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLanguageChange = (lang: Language) => {
    changeLanguage(lang)
    setIsOpen(false)
  }

  // Render a static version on the server to avoid hydration mismatch
  if (!isHydrated) {
    return (
      <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-300 text-slate-700 font-medium">
        <span className="text-lg">🌐</span>
        <span>English</span>
      </div>
    )
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium transition-colors"
        aria-haspopup="true"
        aria-expanded={isOpen}
        title="Change language"
      >
        <span className="text-lg">🌐</span>
        <span>{LANGUAGE_NAMES[language as Language]}</span>
        <span className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}>▼</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-lg shadow-lg z-50">
          <div className="py-1">
            {SUPPORTED_LANGUAGES.map((lang) => (
              <button
                key={lang}
                onClick={() => handleLanguageChange(lang as Language)}
                className={`w-full text-left px-4 py-2 transition-colors ${
                  language === lang
                    ? 'bg-blue-50 text-blue-700 font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {LANGUAGE_NAMES[lang as Language]}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

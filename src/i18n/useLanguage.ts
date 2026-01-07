/**
 * FILE: src/i18n/useLanguage.ts
 * DESCRIPTION: Custom React hook for language management and translation
 * FUNCTION: Provides language state, change handler, and translation function
 * USED IN: All components that need language support and translations
 * DEPENDENCIES:
 *   - React (useState, useEffect, useContext, JSX.Element)
 *   - LanguageContext
 *   - i18n.ts functions
 * LAST MODIFIED: 2026-01-06
 */

'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'
import {
  getTranslations,
  saveLanguage,
  getInitialLanguage,
  translate,
  type Language,
} from './i18n'

export type { Language }

interface LanguageContextType {
  language: Language
  changeLanguage: (language: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

/**
 * Language Provider Component
 * Wraps application and provides language context to all children
 */
export function LanguageProvider({ children }: { children: ReactNode }): React.ReactNode {
  const [language, setLanguage] = useState<Language>('en')
  const [isHydrated, setIsHydrated] = useState(false)

  // Initialize language from localStorage/browser after hydration
  React.useEffect(() => {
    const initialLanguage = getInitialLanguage()
    setLanguage(initialLanguage)
    setIsHydrated(true)
  }, [])

  const changeLanguage = (newLanguage: Language): void => {
    setLanguage(newLanguage)
    saveLanguage(newLanguage)
  }

  const t = (key: string): string => {
    const translations = getTranslations(language)
    return translate(key, translations)
  }

  const value: LanguageContextType = {
    language,
    changeLanguage,
    t,
  }

  // Don't render children until hydration is complete to prevent flash of wrong language
  if (!isHydrated) {
    return null
  }

  return React.createElement(
    LanguageContext.Provider,
    { value },
    children
  )
}

/**
 * Custom hook to use language context
 * @returns Language context object with language, changeLanguage, and t function
 * @throws Error if used outside LanguageProvider
 */
export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}

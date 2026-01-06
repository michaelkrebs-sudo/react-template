/**
 * FILE: src/i18n/i18n.ts
 * DESCRIPTION: Core i18n configuration and translation loader
 * FUNCTION: Loads translation files and manages language data
 * USED IN: useLanguage hook
 * DEPENDENCIES:
 *   - React (requires client-side usage)
 *   - Translation JSON files
 * LAST MODIFIED: 2026-01-06
 */

import en from './locales/en.json'
import de from './locales/de.json'
import es from './locales/es.json'

type Language = 'en' | 'de' | 'es'

const SUPPORTED_LANGUAGES: Language[] = ['en', 'de', 'es']
const DEFAULT_LANGUAGE: Language = 'en'
const STORAGE_KEY = 'nexachron-language'

type Translations = Record<string, string>

const translations: Record<Language, Translations> = {
  en,
  de,
  es,
}

/**
 * Gets translation object for a specific language
 * @param language - Language code to get
 * @returns Translation object
 */
export function getTranslations(language: Language): Translations {
  return translations[language] || translations[DEFAULT_LANGUAGE]
}

/**
 * Gets stored language preference from localStorage
 * @returns Language code or null if not set
 */
export function getStoredLanguage(): Language | null {
  if (typeof window === 'undefined') return null
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored && SUPPORTED_LANGUAGES.includes(stored as Language)) {
    return stored as Language
  }
  return null
}

/**
 * Saves language preference to localStorage
 * @param language - Language code to save
 */
export function saveLanguage(language: Language): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, language)
}

/**
 * Detects browser language and returns supported language code
 * @returns Language code (en, de, es) or default language
 */
export function detectBrowserLanguage(): Language {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE

  const browserLanguage = navigator.language.split('-')[0].toLowerCase()

  if (SUPPORTED_LANGUAGES.includes(browserLanguage as Language)) {
    return browserLanguage as Language
  }

  return DEFAULT_LANGUAGE
}

/**
 * Gets the appropriate language based on priority:
 * 1. Stored preference
 * 2. Browser detected language
 * 3. Default language (English)
 * @returns Language code
 */
export function getInitialLanguage(): Language {
  const stored = getStoredLanguage()
  if (stored) return stored

  const detected = detectBrowserLanguage()
  return detected
}

/**
 * Translates a key to the target language
 * @param key - Translation key
 * @param translationsData - Translation object
 * @returns Translated string or key if not found
 */
export function translate(
  key: string,
  translationsData: Translations
): string {
  return translationsData[key] || key
}

export { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE, type Language }


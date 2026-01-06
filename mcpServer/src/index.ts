#!/usr/bin/env node

/**
 * FILE: src/index.ts
 * DESCRIPTION: MCP i18n Server - Provides translation management tools
 * FUNCTION: Manages translations, languages, and localization operations
 * LAST MODIFIED: 2026-01-06
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'
import * as fs from 'fs'
import * as path from 'path'

const server = new McpServer({
  name: 'i18n-server',
  version: '1.0.0',
})

// Types for translations
type Language = 'en' | 'de' | 'es'
type TranslationKey = string
type TranslationValue = string

interface TranslationData {
  [key: TranslationKey]: TranslationValue
}

interface TranslationStats {
  language: Language
  totalKeys: number
  translatedKeys: number
  untranslatedKeys: number
  coverage: number
}

// Paths configuration
const REACT_APP_PATH = 'c:\\Users\\D033694\\OneDrive - SAP SE\\2-priv\\react-template'
const LOCALES_PATH = path.join(REACT_APP_PATH, 'src', 'i18n', 'locales')

/**
 * Reads translation file for a specific language
 */
function loadTranslations(language: Language): TranslationData {
  try {
    const filePath = path.join(LOCALES_PATH, `${language}.json`)
    const content = fs.readFileSync(filePath, 'utf-8')
    return JSON.parse(content)
  } catch (error) {
    return {}
  }
}

/**
 * Saves translations to file
 */
function saveTranslations(language: Language, data: TranslationData): void {
  const filePath = path.join(LOCALES_PATH, `${language}.json`)
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2))
}

/**
 * Gets all translation keys across all languages
 */
function getAllTranslationKeys(): string[] {
  const languages: Language[] = ['en', 'de', 'es']
  const keySet = new Set<string>()

  languages.forEach((lang) => {
    const translations = loadTranslations(lang)
    Object.keys(translations).forEach((key) => keySet.add(key))
  })

  return Array.from(keySet).sort()
}

/**
 * Gets translation statistics for a language
 */
function getTranslationStats(language: Language): TranslationStats {
  const allKeys = getAllTranslationKeys()
  const translations = loadTranslations(language)
  const translatedKeys = Object.keys(translations).length
  const totalKeys = allKeys.length
  const coverage = totalKeys > 0 ? (translatedKeys / totalKeys) * 100 : 0

  return {
    language,
    totalKeys,
    translatedKeys,
    untranslatedKeys: totalKeys - translatedKeys,
    coverage: Math.round(coverage * 100) / 100,
  }
}

// Register tools
server.registerTool(
  'get_translation',
  {
    description: 'Get a translation value for a specific key and language',
    inputSchema: {
      key: z.string().describe('Translation key (e.g., "hero.title")'),
      language: z.enum(['en', 'de', 'es']).describe('Language code'),
    },
  },
  async ({ key, language }) => {
    const translations = loadTranslations(language as Language)
    const value = translations[key] || `[Missing translation for ${key}]`

    return {
      content: [
        {
          type: 'text',
          text: `Key: ${key}\nLanguage: ${language}\nValue: ${value}`,
        },
      ],
    }
  }
)

server.registerTool(
  'add_translation',
  {
    description: 'Add or update a translation key for multiple languages',
    inputSchema: {
      key: z.string().describe('Translation key (e.g., "new.feature")'),
      en: z.string().describe('English translation'),
      de: z.string().describe('German translation'),
      es: z.string().describe('Spanish translation'),
    },
  },
  async ({ key, en, de, es }) => {
    const languages: Language[] = ['en', 'de', 'es']
    const translations = { en, de, es }

    languages.forEach((lang) => {
      const langTranslations = loadTranslations(lang)
      langTranslations[key] = translations[lang]
      saveTranslations(lang, langTranslations)
    })

    return {
      content: [
        {
          type: 'text',
          text: `✓ Added translation for key "${key}" in all languages`,
        },
      ],
    }
  }
)

server.registerTool(
  'get_translation_stats',
  {
    description: 'Get translation coverage statistics for all languages',
    inputSchema: {
      language: z
        .enum(['en', 'de', 'es', 'all'])
        .optional()
        .describe('Language code or "all" for all languages'),
    },
  },
  async ({ language = 'all' }) => {
    const languages: Language[] = language === 'all' ? ['en', 'de', 'es'] : [language as Language]
    const stats = languages.map((lang) => getTranslationStats(lang))

    const summary = stats
      .map(
        (stat) =>
          `${stat.language.toUpperCase()}: ${stat.translatedKeys}/${stat.totalKeys} (${stat.coverage}%)`
      )
      .join('\n')

    return {
      content: [
        {
          type: 'text',
          text: `Translation Coverage:\n${summary}`,
        },
      ],
    }
  }
)

server.registerTool(
  'list_all_keys',
  {
    description: 'List all translation keys across all languages',
    inputSchema: {
      filter: z.string().optional().describe('Filter keys by prefix (e.g., "hero")'),
    },
  },
  async ({ filter }) => {
    let keys = getAllTranslationKeys()

    if (filter) {
      keys = keys.filter((key) => key.startsWith(filter))
    }

    const keyList = keys.join('\n')
    return {
      content: [
        {
          type: 'text',
          text: `Found ${keys.length} translation keys:\n${keyList}`,
        },
      ],
    }
  }
)

server.registerTool(
  'get_missing_translations',
  {
    description: 'Find missing translations for a specific language',
    inputSchema: {
      language: z.enum(['en', 'de', 'es']).describe('Language code'),
    },
  },
  async ({ language }) => {
    const allKeys = getAllTranslationKeys()
    const translations = loadTranslations(language as Language)
    const missing = allKeys.filter((key) => !translations[key])

    const report = missing.length > 0 ? missing.join('\n') : 'No missing translations!'

    return {
      content: [
        {
          type: 'text',
          text: `Missing translations for ${language} (${missing.length}):\n${report}`,
        },
      ],
    }
  }
)

server.registerTool(
  'search_translations',
  {
    description: 'Search for translations containing specific text',
    inputSchema: {
      text: z.string().describe('Text to search for'),
      language: z
        .enum(['en', 'de', 'es'])
        .optional()
        .describe('Language to search in (default: all)'),
    },
  },
  async ({ text, language }) => {
    const languages: Language[] = language ? [language as Language] : ['en', 'de', 'es']
    const results: string[] = []

    languages.forEach((lang) => {
      const translations = loadTranslations(lang)
      Object.entries(translations).forEach(([key, value]) => {
        if (value.toLowerCase().includes(text.toLowerCase())) {
          results.push(`[${lang}] ${key}: ${value}`)
        }
      })
    })

    const resultText = results.length > 0 ? results.join('\n') : 'No translations found.'

    return {
      content: [
        {
          type: 'text',
          text: `Search results for "${text}" (${results.length} found):\n${resultText}`,
        },
      ],
    }
  }
)

server.registerTool(
  'export_translations',
  {
    description: 'Export all translations as JSON',
    inputSchema: {
      language: z.enum(['en', 'de', 'es']).describe('Language code to export'),
      pretty: z.boolean().optional().describe('Format JSON prettily'),
    },
  },
  async ({ language, pretty = true }) => {
    const translations = loadTranslations(language as Language)
    const json = pretty ? JSON.stringify(translations, null, 2) : JSON.stringify(translations)

    return {
      content: [
        {
          type: 'text',
          text: `Translations for ${language}:\n${json}`,
        },
      ],
    }
  }
)

/**
 * Main function to start the MCP server
 */
async function main() {
  const transport = new StdioServerTransport()
  await server.connect(transport)
  console.error('🌐 i18n MCP Server running on stdio')
}

main().catch((error) => {
  console.error('Fatal error:', error)
  process.exit(1)
})

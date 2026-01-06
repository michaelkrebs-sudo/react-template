/**
 * FILE: src/app/page.tsx
 * DESCRIPTION: Professional landing page for SAP and database consulting business
 * PURPOSE: Main landing page showcasing 25+ years of expertise in SAP data migration, database performance optimization,
 *          and digital transformation services for small to enterprise businesses. Fully internationalized content.
 * DEPENDENCIES:
 *   - Header component (@/components/Header)
 *   - Footer component (@/components/Footer)
 *   - useLanguage hook (@/i18n/useLanguage)
 *   - Tailwind CSS for styling
 * SECTIONS:
 *   - Hero Section: Headline and call-to-action buttons
 *   - Expertise Section: Core services and database technology expertise (SAP HANA, ORACLE, IBM DB2, SAP Apps)
 *   - Features Section: Deep expertise, digital transformation, international experience
 *   - Call-to-Action Section: Business conversion section
 * LANGUAGES: English, German, Spanish (via i18n translation system)
 * LAST MODIFIED: 2026-01-06
 * MODIFIED BY: Consulting Business Implementation
 */

'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useLanguage } from '@/i18n/useLanguage'

export default function Home() {
  const { t } = useLanguage()

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-12 sm:py-16 md:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 mb-4 sm:mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <button className="bg-blue-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold hover:bg-blue-700 transition w-full sm:w-auto">
                {t('hero.cta1')}
              </button>
              <button className="border border-blue-600 text-blue-600 px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold hover:bg-blue-50 transition w-full sm:w-auto">
                {t('hero.cta2')}
              </button>
            </div>
          </div>
        </section>

        {/* Expertise Section */}
        <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-12 sm:mb-16 text-center">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4 sm:mb-6">
                {t('expertise.title')}
              </h2>
              <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto">
                {t('expertise.description')}
              </p>
            </div>

            {/* Expertise Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 mb-12 sm:mb-16">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">{t('expertise.coreServices')}</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-blue-600 font-bold mr-4">✓</span>
                    <div>
                      <p className="font-semibold text-slate-900">{t('expertise.service1.title')}</p>
                      <p className="text-slate-600 text-sm mt-1">{t('expertise.service1.desc')}</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 font-bold mr-4">✓</span>
                    <div>
                      <p className="font-semibold text-slate-900">{t('expertise.service2.title')}</p>
                      <p className="text-slate-600 text-sm mt-1">{t('expertise.service2.desc')}</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 font-bold mr-4">✓</span>
                    <div>
                      <p className="font-semibold text-slate-900">{t('expertise.service3.title')}</p>
                      <p className="text-slate-600 text-sm mt-1">{t('expertise.service3.desc')}</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">{t('expertise.databases')}</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                    <p className="font-bold text-blue-900 text-lg">SAP HANA</p>
                    <p className="text-blue-700 text-sm mt-2">{t('expertise.hana')}</p>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border border-orange-200">
                    <p className="font-bold text-orange-900 text-lg">ORACLE</p>
                    <p className="text-orange-700 text-sm mt-2">{t('expertise.oracle')}</p>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
                    <p className="font-bold text-green-900 text-lg">IBM DB2</p>
                    <p className="text-green-700 text-sm mt-2">{t('expertise.db2')}</p>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border border-purple-200">
                    <p className="font-bold text-purple-900 text-lg">SAP Apps</p>
                    <p className="text-purple-700 text-sm mt-2">{t('expertise.sapapps')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-8 sm:mb-12 text-center">
              {t('features.title')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              <div className="p-6 bg-white border border-slate-200 rounded-lg hover:shadow-lg transition">
                <div className="text-3xl sm:text-4xl mb-4">📊</div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2">{t('features.expertise.title')}</h3>
                <p className="text-sm sm:text-base text-slate-600">
                  {t('features.expertise.description')}
                </p>
              </div>
              <div className="p-6 bg-white border border-slate-200 rounded-lg hover:shadow-lg transition">
                <div className="text-3xl sm:text-4xl mb-4">🚀</div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2">{t('features.digitalization.title')}</h3>
                <p className="text-sm sm:text-base text-slate-600">
                  {t('features.digitalization.description')}
                </p>
              </div>
              <div className="p-6 bg-white border border-slate-200 rounded-lg hover:shadow-lg transition">
                <div className="text-3xl sm:text-4xl mb-4">🌍</div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2">{t('features.international.title')}</h3>
                <p className="text-sm sm:text-base text-slate-600">
                  {t('features.international.description')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-slate-900 text-white py-12 sm:py-16 md:py-20 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">{t('cta.title')}</h2>
            <p className="text-lg sm:text-xl text-slate-300 mb-6 sm:mb-8">
              {t('cta.subtitle')}
            </p>
            <button className="bg-blue-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold hover:bg-blue-700 transition w-full sm:w-auto">
              {t('cta.button')}
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

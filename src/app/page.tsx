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
        <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-6xl font-bold text-slate-900 mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              {t('hero.subtitle')}
            </p>
            <div className="flex gap-4 justify-center">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                {t('hero.cta1')}
              </button>
              <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
                {t('hero.cta2')}
              </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">
              {t('features.title')}
            </h2>
            <div className="grid grid-cols-3 gap-8">
              <div className="p-6 border border-slate-200 rounded-lg hover:shadow-lg transition">
                <div className="text-3xl mb-4">🔒</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{t('features.security.title')}</h3>
                <p className="text-slate-600">
                  {t('features.security.description')}
                </p>
              </div>
              <div className="p-6 border border-slate-200 rounded-lg hover:shadow-lg transition">
                <div className="text-3xl mb-4">⚡</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{t('features.speed.title')}</h3>
                <p className="text-slate-600">
                  {t('features.speed.description')}
                </p>
              </div>
              <div className="p-6 border border-slate-200 rounded-lg hover:shadow-lg transition">
                <div className="text-3xl mb-4">🔧</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{t('features.reliability.title')}</h3>
                <p className="text-slate-600">
                  {t('features.reliability.description')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-slate-900 text-white py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-6">{t('cta.title')}</h2>
            <p className="text-xl text-slate-300 mb-8">
              {t('cta.subtitle')}
            </p>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
              {t('cta.button')}
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

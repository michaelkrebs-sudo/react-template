/**
 * FILE: src/components/Footer.tsx
 * DESCRIPTION: Professional footer component with compliance declarations and multi-language support
 * PURPOSE: Displays company footer with navigation links, professional compliance declarations (GDPR, ISO 27001, SOC 2),
 *          data protection information, and legal disclaimers. Fully internationalized with i18n support.
 * DEPENDENCIES:
 *   - React (useLanguage hook from @/i18n/useLanguage)
 *   - Tailwind CSS for styling
 * FEATURES:
 *   - Professional compliance section (data compliance, certifications, data protection, security standards)
 *   - Multi-language support (English, German, Spanish)
 *   - Responsive design (mobile, tablet, desktop)
 *   - Company information and legal disclaimers
 * LAST MODIFIED: 2026-01-06
 * MODIFIED BY: Consulting Business Implementation
 */

'use client'

import { useLanguage } from '@/i18n/useLanguage'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        {/* Footer Grid - Responsive */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-8">
          <div>
            <h4 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{t('footer.product')}</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#" className="hover:text-white transition">{t('footer.features')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.pricing')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.security')}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{t('footer.company')}</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#" className="hover:text-white transition">{t('footer.about')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.blog')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.careers')}</a></li>
            </ul>
          </div>
          <div className="hidden sm:block">
            <h4 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{t('footer.resources')}</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#" className="hover:text-white transition">{t('footer.documentation')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.api')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.support')}</a></li>
            </ul>
          </div>
          <div className="hidden md:block">
            <h4 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{t('footer.legal')}</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#" className="hover:text-white transition">{t('footer.privacy')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.terms')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.contact')}</a></li>
            </ul>
          </div>
        </div>

        {/* Professional Compliance & Data Protection Declaration */}
        <div className="border-t border-slate-700 py-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm leading-relaxed">
            <div>
              <h5 className="text-white font-semibold mb-3">{t('footer.dataCompliance.title')}</h5>
              <p className="text-slate-400">{t('footer.dataCompliance.description')}</p>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-3">{t('footer.certifications.title')}</h5>
              <p className="text-slate-400">{t('footer.certifications.description')}</p>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-3">{t('footer.dataProtection.title')}</h5>
              <p className="text-slate-400">{t('footer.dataProtection.description')}</p>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-3">{t('footer.securityStandards.title')}</h5>
              <p className="text-slate-400">{t('footer.securityStandards.description')}</p>
            </div>
          </div>
        </div>

        {/* Footer Bottom - Responsive */}
        <div className="border-t border-slate-700 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div>
              <p className="text-xs sm:text-sm text-slate-400 mb-2">{t('footer.copyright')}</p>
              <p className="text-xs text-slate-500">{t('footer.companyInfo')}</p>
            </div>
            <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm">
              <a href="#" className="hover:text-white transition">{t('footer.twitter')}</a>
              <a href="#" className="hover:text-white transition">{t('footer.linkedin')}</a>
              <a href="#" className="hover:text-white transition">{t('footer.github')}</a>
            </div>
          </div>
          <p className="text-xs text-slate-500 border-t border-slate-700 pt-4 mt-4">{t('footer.legalDisclaimer')}</p>
        </div>
      </div>
    </footer>
  )
}

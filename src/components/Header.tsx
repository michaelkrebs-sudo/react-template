/**
 * FILE: src/components/Header.tsx
 * DESCRIPTION: Navigation header component with authentication support
 * PURPOSE: Displays company branding, navigation links, language selector, user status, and auth buttons
 *          Responsive design with mobile menu for small screens
 * DEPENDENCIES:
 *   - React (useState hook)
 *   - lucide-react (User, Menu, LogOut icons)
 *   - useAuth hook (@/context/AuthContext)
 *   - LanguageSelector component (@/components/LanguageSelector)
 *   - next/link, next/navigation
 *   - Tailwind CSS
 * FEATURES:
 *   - Company branding with logo
 *   - Responsive navigation (desktop menu and mobile hamburger)
 *   - Language selector for EN/DE/ES
 *   - User authentication status display
 *   - Logout button when authenticated
 *   - Login/Sign up links when not authenticated
 *   - Mobile menu toggle
 * LAST MODIFIED: January 6, 2026
 */

'use client'

import { User, Menu, LogOut } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import LanguageSelector from './LanguageSelector'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/i18n/useLanguage'

interface HeaderProps {
  hideLanguageSelector?: boolean
}

export default function Header({ hideLanguageSelector = false }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const router = useRouter()
  const { t } = useLanguage()

  const handleLogout = () => {
    // Simply navigate to goodbye page - logout will happen there
    router.replace('/goodbye');
  }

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

        {/* Right Side - Language & Auth */}
        <div className="flex gap-2 sm:gap-3 items-center">
          {!hideLanguageSelector && (
            <div className="hidden sm:block">
              <LanguageSelector />
            </div>
          )}
          
          {user ? (
            <>
              {/* User Profile Display */}
              <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-slate-100 rounded-lg">
                <User size={18} className="text-slate-600" />
                <span className="text-sm text-slate-700 truncate max-w-xs">{user.email}</span>
              </div>
              
              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut size={24} />
              </button>
            </>
          ) : (
            <Link href="/login">
              <button className="p-2 text-slate-900 hover:bg-slate-100 rounded-lg transition-colors" title="Sign In">
                <User size={24} />
              </button>
            </Link>
          )}
          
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
            
            {/* Mobile Auth Section */}
            {user && (
              <div className="border-t border-slate-200 pt-3 mt-3">
                <div className="text-xs text-slate-500 mb-2">{t('login.signedInAs') || 'Signed in as'}</div>
                <p className="text-sm font-medium text-slate-900 mb-3 truncate">{user.email}</p>
                <button
                  onClick={handleLogout}
                  className="w-full text-left text-sm text-red-600 hover:text-red-700 py-2 transition"
                >
                  {t('login.logout') || 'Sign out'}
                </button>
              </div>
            )}
            
            {!user && (
              <div className="border-t border-slate-200 pt-3 mt-3">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <span className="text-slate-600 hover:text-slate-900 py-2 block transition">
                    {t('header.login') || 'Sign In'}
                  </span>
                </Link>
              </div>
            )}
            
            {!hideLanguageSelector && (
              <div className="border-t border-slate-200 pt-3 mt-3 sm:hidden">
                <LanguageSelector />
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}

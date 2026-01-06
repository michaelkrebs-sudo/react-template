'use client'

import LanguageSelector from './LanguageSelector'

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-slate-900">
          Nexachron
        </div>
        <nav className="flex gap-6">
          <a href="#" className="text-slate-600 hover:text-slate-900">Features</a>
          <a href="#" className="text-slate-600 hover:text-slate-900">Pricing</a>
          <a href="#" className="text-slate-600 hover:text-slate-900">About</a>
          <a href="#" className="text-slate-600 hover:text-slate-900">Contact</a>
        </nav>
        <div className="flex gap-3 items-center">
          <LanguageSelector />
          <button className="text-slate-900 hover:text-slate-600">Sign In</button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Get Started
          </button>
        </div>
      </div>
    </header>
  )
}

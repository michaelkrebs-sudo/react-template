/**
 * FILE: src/app/register/page.tsx
 * DESCRIPTION: User registration page
 * PURPOSE: Display registration form for new users to create accounts
 * DEPENDENCIES: Header, Footer, RegisterForm components
 * FEATURES: Registration form with email/password, user creation in Firestore
 * LAST MODIFIED: January 6, 2026
 */

'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import RegisterForm from '@/components/RegisterForm'

export default function Register() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">Create Your Account</h1>
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
              Join Nexachron today and start your digital transformation journey
            </p>
          </div>

          <RegisterForm />
        </div>
      </main>

      <Footer />
    </div>
  )
}

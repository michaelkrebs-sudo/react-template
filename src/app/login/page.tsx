/**
 * FILE: src/app/login/page.tsx
 * DESCRIPTION: Login page layout and structure
 * PURPOSE: Display login form and handle authentication flow
 * DEPENDENCIES: LoginForm, Header, Footer, useLanguage
 * FEATURES: Professional login page, responsive design, language support
 * LAST MODIFIED: January 6, 2026
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/i18n/useLanguage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { t } = useLanguage();

  // Redirect if already logged in
  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">{t('login.loading') || 'Loading...'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          {/* Login Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {t('login.title') || 'Sign In'}
            </h1>
            <p className="text-gray-600">
              {t('login.subtitle') || 'Enter your email and password to access your account'}
            </p>
          </div>

          {/* Login Form Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <LoginForm />
          </div>

          {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              {t('login.noAccount') || "Don't have an account?"}{' '}
              <a href="/register" className="text-blue-600 hover:text-blue-700 font-medium">
                {t('login.signUp') || 'Sign Up'}
              </a>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

/**
 * FILE: src/app/goodbye/page.tsx
 * DESCRIPTION: Goodbye/logout confirmation page
 * PURPOSE: Display a friendly goodbye message before redirecting to home
 * DEPENDENCIES: useEffect, useRouter, Header, Footer
 * LAST MODIFIED: January 7, 2026
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function GoodbyePage() {
  const router = useRouter();
  const { logout } = useAuth();

  useEffect(() => {
    // Sign out the user immediately
    const signOut = async () => {
      try {
        await logout();
      } catch (error) {
        console.error('Logout failed:', error);
      }
    };
    signOut();
  }, [logout]);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-1 flex items-center justify-center py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
            Thank You!
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 mb-8">
            Thank you very much for using Nexachron. We look forward to seeing you in your next session.
          </p>

          <div className="mt-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

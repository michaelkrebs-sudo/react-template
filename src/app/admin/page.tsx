/**
 * FILE: src/app/admin/page.tsx
 * DESCRIPTION: Admin dashboard page
 * PURPOSE: Provide admin interface for managing the application
 * DEPENDENCIES: React, Firebase Auth, NextJS routing
 * FEATURES: Role-based access control, admin-only content
 * NOTE: Admin pages are ENGLISH ONLY - no i18n/translations
 * LAST MODIFIED: January 7, 2026
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AdminPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  // Redirect if not logged in or not an admin
  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.push('/login');
    }
  }, [user, loading, router]);

  // Show loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  // Only show admin content if user is authenticated and is admin
  if (!user || user.role !== 'admin') {
    return null;
  }

  return (
    <>
      <Header hideLanguageSelector={true} />
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Admin Dashboard
            </h1>
            <p className="text-lg text-slate-600">
              Manage your application and users
            </p>
          </div>

          {/* Welcome Card */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8 border-l-4 border-primary">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              Welcome, {user?.displayName || user?.email}
            </h2>
            <p className="text-slate-600 mb-4">
              You have full access to the admin panel. Use the options below to manage your application.
            </p>
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Users Management */}
            <Link href="/admin/users">
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-slate-900">
                      User Management
                    </h3>
                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-2a6 6 0 0112 0v2z" />
                    </svg>
                  </div>
                  <p className="text-slate-600 mb-4">
                    View and manage all registered users in the system
                  </p>
                </div>
                <span className="text-primary font-semibold hover:text-primary-dark transition-colors">
                  Manage Users →
                </span>
              </div>
            </Link>

            {/* Settings */}
            <Link href="/admin/settings">
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-slate-900">
                      Application Settings
                    </h3>
                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <p className="text-slate-600 mb-4">
                    Configure application settings and preferences
                  </p>
                </div>
                <span className="text-primary font-semibold hover:text-primary-dark transition-colors">
                  Configure →
                </span>
              </div>
            </Link>

            {/* Analytics */}
            <Link href="/admin/analytics">
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-slate-900">
                      Analytics
                    </h3>
                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <p className="text-slate-600 mb-4">
                    View detailed analytics and system statistics
                  </p>
                </div>
                <span className="text-primary font-semibold hover:text-primary-dark transition-colors">
                  View Analytics →
                </span>
              </div>
            </Link>
          </div>

          {/* Admin Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              Admin Access Granted
            </h3>
            <p className="text-blue-800">
              You have access to this admin panel because your account has been assigned the admin role. For security reasons, admin status is managed in the Firestore users collection.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

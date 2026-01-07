/**
 * FILE: src/app/dashboard/page.tsx
 * DESCRIPTION: Dashboard page for authenticated users
 * PURPOSE: Display user dashboard after successful login
 * DEPENDENCIES: useAuth, useRouter, Header, Footer
 * FEATURES: User profile display, protected route, logout functionality
 * LAST MODIFIED: January 6, 2026
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FileText, Settings } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Welcome, {user.email}!
            </h1>
            <p className="text-gray-600">
              You are successfully logged in to Nexachron
            </p>
          </div>

          {/* User Information Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Information</h2>
            
            <div className="space-y-4">
              <div className="border-b border-gray-200 pb-4">
                <p className="text-sm text-gray-600 mb-1">Email Address</p>
                <p className="text-lg font-medium text-gray-900">{user.email}</p>
              </div>

              {user.phoneNumber && (
                <div className="border-b border-gray-200 pb-4">
                  <p className="text-sm text-gray-600 mb-1">Phone Number</p>
                  <p className="text-lg font-medium text-gray-900">{user.phoneNumber}</p>
                </div>
              )}

              <div className="border-b border-gray-200 pb-4">
                <p className="text-sm text-gray-600 mb-1">User ID</p>
                <p className="text-lg font-mono text-gray-900 break-all">{user.uid}</p>
              </div>

              <div className="border-b border-gray-200 pb-4">
                <p className="text-sm text-gray-600 mb-1">Email Verified</p>
                <p className="text-lg font-medium text-gray-900">
                  {user.emailVerified ? (
                    <span className="text-green-600">✓ Verified</span>
                  ) : (
                    <span className="text-yellow-600">⚠ Not Verified</span>
                  )}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Account Status</p>
                <p className="text-lg font-medium text-gray-900">
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                    Active
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Coming Soon Features */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Maintain My Data Tile */}
              <Link href="/dashboard/my-data" className="h-full">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow h-full flex flex-col justify-between cursor-pointer">
                  <div>
                    <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                      <FileText className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Maintain My Data
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Manage your personal and business information, including address, shipping address, and VAT number
                    </p>
                  </div>
                  <span className="inline-block mt-4 text-blue-600 font-medium text-sm hover:text-blue-700">
                    Open →
                  </span>
                </div>
              </Link>

              {/* Placeholder Tiles */}
              {['Project Management', 'Team Collaboration'].map((feature) => (
                <div key={feature} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center h-full flex flex-col justify-between">
                  <div>
                    <p className="text-gray-600 mb-2">{feature}</p>
                  </div>
                  <p className="text-sm text-gray-400">Coming Soon</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

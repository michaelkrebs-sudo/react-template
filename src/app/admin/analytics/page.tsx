/**
 * FILE: src/app/admin/analytics/page.tsx
 * PURPOSE: Admin analytics and statistics dashboard
 * FEATURES: User statistics, activity metrics, login analytics
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { db } from '@/lib/firebase';
import { collection, getDocs, query } from 'firebase/firestore';
import { TrendingUp, Users, LogIn, Activity } from 'lucide-react';

interface Analytics {
  totalUsers: number;
  activeUsers: number;
  adminCount: number;
  inactiveUsers: number;
  suspendedUsers: number;
  averageLoginCount: number;
}

export default function AdminAnalyticsPage() {
  const router = useRouter();
  const { user: currentUser, loading } = useAuth();
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loadingAnalytics, setLoadingAnalytics] = useState(true);

  // Check admin access
  useEffect(() => {
    if (!loading && (!currentUser || currentUser.role !== 'admin')) {
      router.push('/login');
    }
  }, [currentUser, loading, router]);

  // Fetch analytics data
  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') return;

    const fetchAnalytics = async () => {
      try {
        setLoadingAnalytics(true);
        const usersSnapshot = await getDocs(collection(db, 'users'));
        
        let totalUsers = 0;
        let activeUsers = 0;
        let adminCount = 0;
        let inactiveUsers = 0;
        let suspendedUsers = 0;
        let totalLoginCount = 0;

        usersSnapshot.forEach((doc) => {
          const userData = doc.data();
          totalUsers++;
          
          if (userData.status === 'active') activeUsers++;
          if (userData.status === 'inactive') inactiveUsers++;
          if (userData.status === 'suspended') suspendedUsers++;
          if (userData.role === 'admin') adminCount++;
          
          totalLoginCount += userData.loginCount || 0;
        });

        const averageLoginCount = totalUsers > 0 ? Math.round(totalLoginCount / totalUsers) : 0;

        setAnalytics({
          totalUsers,
          activeUsers,
          adminCount,
          inactiveUsers,
          suspendedUsers,
          averageLoginCount,
        });
      } catch (error) {
        console.error('Error fetching analytics:', error);
      } finally {
        setLoadingAnalytics(false);
      }
    };

    fetchAnalytics();
  }, [currentUser]);

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Not admin
  if (!currentUser || currentUser.role !== 'admin') {
    return null;
  }

  return (
    <>
      <Header hideLanguageSelector={true} />
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => router.push('/admin')}
              className="mb-4 px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            >
              ← Back to Dashboard
            </button>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Analytics</h1>
            <p className="text-slate-600">View detailed statistics and system insights</p>
          </div>

          {/* Loading State */}
          {loadingAnalytics ? (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 text-center">
              <p className="text-slate-600">Loading analytics...</p>
            </div>
          ) : analytics ? (
            <>
              {/* Key Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Total Users */}
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-slate-600">Total Users</h3>
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <p className="text-3xl font-bold text-slate-900">{analytics.totalUsers}</p>
                  <p className="text-xs text-slate-500 mt-2">All registered users</p>
                </div>

                {/* Active Users */}
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-slate-600">Active Users</h3>
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-3xl font-bold text-green-600">{analytics.activeUsers}</p>
                  <p className="text-xs text-slate-500 mt-2">
                    {analytics.totalUsers > 0 && (
                      <>
                        {Math.round((analytics.activeUsers / analytics.totalUsers) * 100)}% of total
                      </>
                    )}
                  </p>
                </div>

                {/* Admin Count */}
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-slate-600">Administrators</h3>
                    <Activity className="w-5 h-5 text-purple-600" />
                  </div>
                  <p className="text-3xl font-bold text-purple-600">{analytics.adminCount}</p>
                  <p className="text-xs text-slate-500 mt-2">Admin accounts</p>
                </div>

                {/* Avg Logins */}
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-slate-600">Avg Logins</h3>
                    <LogIn className="w-5 h-5 text-orange-600" />
                  </div>
                  <p className="text-3xl font-bold text-orange-600">{analytics.averageLoginCount}</p>
                  <p className="text-xs text-slate-500 mt-2">Per user on average</p>
                </div>
              </div>

              {/* User Status Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Status Distribution */}
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                  <h2 className="text-lg font-semibold text-slate-900 mb-6">User Status Distribution</h2>
                  <div className="space-y-4">
                    {/* Active */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-slate-700">Active</span>
                        <span className="text-sm font-semibold text-slate-900">{analytics.activeUsers}</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{
                            width: `${
                              analytics.totalUsers > 0
                                ? (analytics.activeUsers / analytics.totalUsers) * 100
                                : 0
                            }%`,
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Inactive */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-slate-700">Inactive</span>
                        <span className="text-sm font-semibold text-slate-900">{analytics.inactiveUsers}</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-yellow-500 h-2 rounded-full"
                          style={{
                            width: `${
                              analytics.totalUsers > 0
                                ? (analytics.inactiveUsers / analytics.totalUsers) * 100
                                : 0
                            }%`,
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Suspended */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-slate-700">Suspended</span>
                        <span className="text-sm font-semibold text-slate-900">{analytics.suspendedUsers}</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-red-500 h-2 rounded-full"
                          style={{
                            width: `${
                              analytics.totalUsers > 0
                                ? (analytics.suspendedUsers / analytics.totalUsers) * 100
                                : 0
                            }%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* User Role Breakdown */}
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                  <h2 className="text-lg font-semibold text-slate-900 mb-6">User Role Distribution</h2>
                  <div className="space-y-6">
                    {/* Admins */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="text-sm font-medium text-slate-700">Administrators</p>
                          <p className="text-xs text-slate-500">Full access users</p>
                        </div>
                        <span className="text-2xl font-bold text-purple-600">{analytics.adminCount}</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-purple-500 h-2 rounded-full"
                          style={{
                            width: `${
                              analytics.totalUsers > 0
                                ? (analytics.adminCount / analytics.totalUsers) * 100
                                : 0
                            }%`,
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Regular Users */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="text-sm font-medium text-slate-700">Regular Users</p>
                          <p className="text-xs text-slate-500">Standard access users</p>
                        </div>
                        <span className="text-2xl font-bold text-slate-600">
                          {analytics.totalUsers - analytics.adminCount}
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-slate-400 h-2 rounded-full"
                          style={{
                            width: `${
                              analytics.totalUsers > 0
                                ? ((analytics.totalUsers - analytics.adminCount) / analytics.totalUsers) * 100
                                : 0
                            }%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary Info */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Analytics Summary</h3>
                <ul className="space-y-2 text-sm text-blue-800">
                  <li>• Total registered users in system: <strong>{analytics.totalUsers}</strong></li>
                  <li>• Active user engagement rate: <strong>{analytics.totalUsers > 0 ? Math.round((analytics.activeUsers / analytics.totalUsers) * 100) : 0}%</strong></li>
                  <li>• Administrator accounts: <strong>{analytics.adminCount}</strong></li>
                  <li>• Average login count per user: <strong>{analytics.averageLoginCount}</strong></li>
                  <li>• Inactive accounts requiring attention: <strong>{analytics.inactiveUsers + analytics.suspendedUsers}</strong></li>
                </ul>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 text-center">
              <p className="text-slate-600">No analytics data available</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

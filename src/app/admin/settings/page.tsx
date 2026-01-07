/**
 * FILE: src/app/admin/settings/page.tsx
 * PURPOSE: Admin application settings page
 * FEATURES: Configure system-wide settings, feature flags, maintenance mode
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import { logSettingsChange } from '@/lib/activityLogger';
import { AlertCircle } from 'lucide-react';

interface AppSettings {
  maintenance_mode: boolean;
  max_login_attempts: number;
  lockout_duration_minutes: number;
  email_notifications_enabled: boolean;
}

export default function AdminSettingsPage() {
  const router = useRouter();
  const { user: currentUser, loading } = useAuth();
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [loadingSettings, setLoadingSettings] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  // Check admin access
  useEffect(() => {
    if (!loading && (!currentUser || currentUser.role !== 'admin')) {
      router.push('/login');
    }
  }, [currentUser, loading, router]);

  // Fetch settings
  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') return;

    const fetchSettings = async () => {
      try {
        setLoadingSettings(true);
        const settingsSnapshot = await getDocs(collection(db, 'admin_settings'));
        
        const settingsData: Partial<AppSettings> = {};
        settingsSnapshot.forEach((doc) => {
          settingsData[doc.id as keyof AppSettings] = doc.data().value;
        });

        setSettings(settingsData as AppSettings);
      } catch (error) {
        console.error('Error fetching settings:', error);
      } finally {
        setLoadingSettings(false);
      }
    };

    fetchSettings();
  }, [currentUser]);

  // Handle setting change
  const handleSettingChange = async (
    settingKey: keyof AppSettings,
    newValue: string | number | boolean
  ) => {
    if (!settings || !currentUser) return;

    const oldValue = settings[settingKey];
    
    // Don't update if value hasn't changed
    if (oldValue === newValue) return;

    try {
      setSaving(true);
      await updateDoc(doc(db, 'admin_settings', settingKey), {
        value: newValue,
      });

      // Log the change
      await logSettingsChange(
        currentUser.email || 'unknown',
        currentUser.uid || 'unknown',
        settingKey,
        oldValue as string | number | boolean | null,
        newValue as string | number | boolean | null
      );

      // Update local state
      setSettings({
        ...settings,
        [settingKey]: newValue,
      });

      // Show saved message
      setSavedMessage('✓ Settings saved successfully');
      setTimeout(() => setSavedMessage(''), 3000);
    } catch (error) {
      console.error('Error updating setting:', error);
      alert('Failed to update setting');
    } finally {
      setSaving(false);
    }
  };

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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => router.push('/admin')}
              className="mb-4 px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            >
              ← Back to Dashboard
            </button>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Application Settings</h1>
            <p className="text-slate-600">Configure system-wide settings and preferences</p>
          </div>

          {/* Saved Message */}
          {savedMessage && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800">{savedMessage}</p>
            </div>
          )}

          {/* Loading State */}
          {loadingSettings ? (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 text-center">
              <p className="text-slate-600">Loading settings...</p>
            </div>
          ) : settings ? (
            <>
              {/* Security Settings */}
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-6">
                <div className="flex items-center gap-2 mb-6">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                  <h2 className="text-lg font-semibold text-slate-900">Security Settings</h2>
                </div>

                <div className="space-y-6">
                  {/* Maintenance Mode */}
                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50">
                    <div>
                      <h3 className="font-medium text-slate-900">Maintenance Mode</h3>
                      <p className="text-sm text-slate-600 mt-1">
                        When enabled, only admins can access the application
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        handleSettingChange('maintenance_mode', !settings.maintenance_mode)
                      }
                      disabled={saving}
                      className={`toggle-switch ${
                        settings.maintenance_mode ? 'enabled' : 'disabled'
                      } ${saving ? 'disabled' : ''}`}
                    >
                      <div className="toggle-slider"></div>
                    </button>
                  </div>

                  {/* Max Login Attempts */}
                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50">
                    <div>
                      <h3 className="font-medium text-slate-900">Max Login Attempts</h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Maximum failed login attempts before account lockout
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          handleSettingChange(
                            'max_login_attempts',
                            Math.max(1, settings.max_login_attempts - 1)
                          )
                        }
                        disabled={saving || settings.max_login_attempts <= 1}
                        className="px-3 py-2 bg-slate-200 text-slate-800 rounded hover:bg-slate-300 disabled:opacity-50"
                      >
                        −
                      </button>
                      <span className="w-12 text-center font-semibold text-slate-900">
                        {settings.max_login_attempts}
                      </span>
                      <button
                        onClick={() =>
                          handleSettingChange(
                            'max_login_attempts',
                            Math.min(20, settings.max_login_attempts + 1)
                          )
                        }
                        disabled={saving || settings.max_login_attempts >= 20}
                        className="px-3 py-2 bg-slate-200 text-slate-800 rounded hover:bg-slate-300 disabled:opacity-50"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Lockout Duration */}
                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50">
                    <div>
                      <h3 className="font-medium text-slate-900">Lockout Duration</h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Minutes to lock account after max attempts exceeded
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          handleSettingChange(
                            'lockout_duration_minutes',
                            Math.max(5, settings.lockout_duration_minutes - 5)
                          )
                        }
                        disabled={saving || settings.lockout_duration_minutes <= 5}
                        className="px-3 py-2 bg-slate-200 text-slate-800 rounded hover:bg-slate-300 disabled:opacity-50"
                      >
                        −
                      </button>
                      <span className="w-16 text-center font-semibold text-slate-900">
                        {settings.lockout_duration_minutes}m
                      </span>
                      <button
                        onClick={() =>
                          handleSettingChange(
                            'lockout_duration_minutes',
                            Math.min(240, settings.lockout_duration_minutes + 5)
                          )
                        }
                        disabled={saving || settings.lockout_duration_minutes >= 240}
                        className="px-3 py-2 bg-slate-200 text-slate-800 rounded hover:bg-slate-300 disabled:opacity-50"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notification Settings */}
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-6">Notification Settings</h2>

                <div className="space-y-4">
                  {/* Email Notifications */}
                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50">
                    <div>
                      <h3 className="font-medium text-slate-900">Email Notifications</h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Send email notifications for important system events
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        handleSettingChange(
                          'email_notifications_enabled',
                          !settings.email_notifications_enabled
                        )
                      }
                      disabled={saving}
                      className={`toggle-switch ${
                        settings.email_notifications_enabled ? 'enabled' : 'disabled'
                      } ${saving ? 'disabled' : ''}`}
                    >
                      <div className="toggle-slider"></div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Settings Info */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Settings Information</h3>
                <ul className="space-y-2 text-sm text-blue-800">
                  <li>• All changes are logged to the activity log with timestamps</li>
                  <li>• Settings take effect immediately across the application</li>
                  <li>• Use Maintenance Mode to prevent user access while performing updates</li>
                  <li>• Account lockout settings protect against brute force attacks</li>
                </ul>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 text-center">
              <p className="text-slate-600">No settings available</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

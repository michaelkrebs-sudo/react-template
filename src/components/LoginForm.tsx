/**
 * FILE: src/components/LoginForm.tsx
 * DESCRIPTION: Login form component with email/password authentication
 * PURPOSE: Handle user login with Firebase authentication and form validation
 * DEPENDENCIES: React, Firebase Auth, useLanguage, useAuth, useRouter
 * FEATURES: Email/password form, error handling, loading state, automatic redirect
 * LAST MODIFIED: January 6, 2026
 */

'use client';

import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { useLanguage } from '@/i18n/useLanguage';
import { useRouter } from 'next/navigation';
import { AlertCircle, Eye, EyeOff, Loader } from 'lucide-react';

export default function LoginForm() {
  const router = useRouter();
  const { t } = useLanguage();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validate inputs
      if (!email || !password) {
        setError(t('login.error.requiredFields') || 'Email and password are required');
        setLoading(false);
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError(t('login.error.invalidEmail') || 'Please enter a valid email address');
        setLoading(false);
        return;
      }

      // Sign in with Firebase
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log('✓ Firebase Login successful:', userCredential.user.email);
      console.log('🔐 User UID:', userCredential.user.uid);
      
      // Get user document from Firestore to check role
      console.log('🔍 Fetching user document from Firestore...');
      const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
      console.log('📄 User document exists:', userDoc.exists());
      console.log('📄 User document data:', userDoc.data());
      const userRole = userDoc.data()?.role || 'user';
      console.log('👤 User role (raw):', userDoc.data()?.role);
      console.log('👤 User role (assigned):', userRole);
      console.log('👤 Role type:', typeof userRole);
      console.log('👤 Is admin check (===):', userRole === 'admin');
      console.log('👤 Is admin check (===, trim):', userRole?.trim() === 'admin');
      
      // Clear form
      setEmail('');
      setPassword('');
      setError('');
      
      // Redirect based on user role
      console.log('🚀 About to redirect...');
      console.log('🚀 Condition check: userRole === "admin" →', userRole === 'admin');
      
      // Use setTimeout to prevent Fast Refresh interruption
      setTimeout(() => {
        if (userRole === 'admin') {
          console.log('→ ADMIN detected, calling router.replace("/admin")');
          router.replace('/admin');
        } else {
          console.log('→ REGULAR USER, calling router.replace("/dashboard")');
          router.replace('/dashboard');
        }
        console.log('🚀 Redirect call completed');
      }, 100);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Login failed';
      console.error('❌ Login error:', errorMessage);
      
      // Handle specific Firebase errors
      if (errorMessage.includes('user-not-found')) {
        setError(t('login.error.userNotFound') || 'User not found');
      } else if (errorMessage.includes('wrong-password')) {
        setError(t('login.error.wrongPassword') || 'Incorrect password');
      } else if (errorMessage.includes('too-many-requests')) {
        setError(t('login.error.tooManyAttempts') || 'Too many login attempts. Try again later.');
      } else {
        setError(t('login.error.loginFailed') || 'Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      {/* Error Alert */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Email Field */}
      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          {t('login.email') || 'Email Address'}
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('login.emailPlaceholder') || 'you@example.com'}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
          disabled={loading}
        />
      </div>

      {/* Password Field */}
      <div className="mb-6">
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
          {t('login.password') || 'Password'}
        </label>
        <div className="relative">
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t('login.passwordPlaceholder') || 'Enter your password'}
            className="w-full px-4 py-2 text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            disabled={loading}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
            disabled={loading}
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-lg transition flex items-center justify-center gap-2"
      >
        {loading && <Loader className="w-4 h-4 animate-spin" />}
        {loading ? (t('login.loggingIn') || 'Logging in...') : (t('login.submit') || 'Sign In')}
      </button>

      {/* Links Section */}
      <div className="mt-4 space-y-2 text-center">
        <div>
          <a href="#" className="text-sm text-blue-600 hover:text-blue-700">
            {t('login.forgotPassword') || 'Forgot your password?'}
          </a>
        </div>
        <div className="pt-2 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            {t('login.noAccount') || "Don't have an account?"}{' '}
            <a href="/register" className="text-blue-600 hover:text-blue-700 font-semibold">
              {t('login.signUp') || 'Sign Up'}
            </a>
          </p>
        </div>
      </div>
    </form>
  );
}

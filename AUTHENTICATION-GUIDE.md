# Authentication System - Setup & Usage Guide

## Overview

This document provides a comprehensive guide for the Firebase authentication system implemented in the Nexachron application. The authentication system includes login functionality, user session management, and role-based access control.

## Architecture

### Components

1. **Firebase Configuration** (`src/lib/firebase.ts`)
   - Initializes Firebase SDK
   - Exports auth instance for authentication
   - Exports db instance for Firestore access

2. **Authentication Context** (`src/context/AuthContext.tsx`)
   - Manages global authentication state
   - Tracks user session
   - Provides logout functionality
   - Fetches user data from Firestore

3. **Login Page** (`src/app/login/page.tsx`)
   - Displays login form
   - Handles redirect for authenticated users
   - Shows loading state during auth check

4. **Login Form Component** (`src/components/LoginForm.tsx`)
   - Email and password input fields
   - Form validation
   - Firebase authentication integration
   - Error message display
   - Password visibility toggle

5. **Dashboard Page** (`src/app/dashboard/page.tsx`)
   - Protected route for authenticated users
   - Displays user profile information
   - Shows user email, phone, and UID
   - Verifies email status
   - Shows account status

6. **Header Component** (Updated)
   - Shows user email when logged in
   - Displays logout button
   - Shows login link for guests
   - Responsive mobile menu

## Setup Instructions

### 1. Environment Variables

Create `.env.local` file in the project root with your Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=nexachron-37f34.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=nexachron-37f34
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=nexachron-37f34.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

**Note:** The `NEXT_PUBLIC_` prefix makes these variables available in browser code (safe for public API keys).

### 2. Firebase Project Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: `nexachron-37f34`
3. Navigate to Project Settings
4. Copy your web app credentials
5. Paste them into `.env.local`

### 3. Enable Firebase Services

In Firebase Console, ensure these services are enabled:

- **Authentication**: Enable Email/Password provider
  - Project Settings → Authentication → Sign-in method
  - Enable "Email/Password"

- **Firestore Database**: Already set up with users collection
  - Structure matches the document format provided
  - Collections → users (existing)

### 4. Create Test User

1. Go to Firebase Console → Authentication → Users
2. Click "Add user"
3. Email: `test@example.com`
4. Password: `password123`
5. Click "Create user"

6. Navigate to Firestore → Collection "users"
7. Create document with UID from step 5
8. Add fields:
   ```
   email: test@example.com
   emailVerified: true
   role: user
   status: active
   phoneNumber: +1234567890
   createdAt: 2026-01-06
   lastLoginAt: 2026-01-06
   ```

## Usage

### User Login Flow

1. **Navigate to Login Page**
   - URL: `http://localhost:3000/login`
   - Home page has login button in header

2. **Enter Credentials**
   - Email: `test@example.com`
   - Password: `password123`
   - Click "Sign In"

3. **Automatic Redirect**
   - Upon successful login, redirects to `/dashboard`
   - Shows user profile information

4. **View Profile**
   - Dashboard displays:
     - Email address
     - Phone number (if available)
     - User ID
     - Email verification status
     - Account status

5. **Logout**
   - Click logout button in header
   - Redirected to home page
   - Header shows login button again

### Protected Routes

The following routes are protected and require authentication:

- `/dashboard` - User dashboard (redirects to `/login` if not authenticated)

To add more protected routes:

```tsx
// In your route component
'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProtectedPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) return null;

  return <div>Protected Content</div>;
}
```

### Using Authentication in Components

#### Access Current User

```tsx
import { useAuth } from '@/context/AuthContext';

export default function MyComponent() {
  const { user, loading, error } = useAuth();

  if (loading) return <p>Loading...</p>;

  if (user) {
    return <p>Welcome, {user.email}!</p>;
  }

  return <p>Please log in</p>;
}
```

#### Perform Logout

```tsx
const { logout } = useAuth();

async function handleLogout() {
  try {
    await logout();
    // Optionally redirect
    router.push('/');
  } catch (err) {
    console.error('Logout failed:', err);
  }
}
```

## Error Handling

The login form handles various Firebase errors:

| Error | Message |
|-------|---------|
| Empty fields | "Email and password are required" |
| Invalid email format | "Please enter a valid email address" |
| User not found | "User not found" |
| Wrong password | "Incorrect password" |
| Too many attempts | "Too many login attempts. Try again later." |
| Other errors | "Login failed. Please try again." |

## Multi-Language Support

Login-related text is fully translated:

**English (en.json)**
```json
"login.title": "Sign In to Nexachron"
"login.email": "Email Address"
"login.password": "Password"
"login.submit": "Sign In"
"login.error.wrongPassword": "Incorrect password"
```

**German (de.json)**
```json
"login.title": "Bei Nexachron anmelden"
"login.email": "E-Mail-Adresse"
"login.password": "Passwort"
"login.submit": "Anmelden"
"login.error.wrongPassword": "Falsches Passwort"
```

**Spanish (es.json)**
```json
"login.title": "Iniciar sesión en Nexachron"
"login.email": "Dirección de correo electrónico"
"login.password": "Contraseña"
"login.submit": "Iniciar sesión"
"login.error.wrongPassword": "Contraseña incorrecta"
```

## User Data Structure

The Firestore `users` collection stores:

```
users/
  ├── uid1/
  │   ├── email: string
  │   ├── emailVerified: boolean
  │   ├── phoneNumber: string (optional)
  │   ├── role: string (user/admin)
  │   ├── status: string (active/inactive)
  │   ├── mfaEnrolled: boolean
  │   ├── mfaRequired: boolean
  │   ├── providers: array (password, google, etc)
  │   ├── createdAt: timestamp
  │   └── lastLoginAt: timestamp
```

## Security Considerations

### Current Implementation

- ✅ Email/password authentication
- ✅ Password visibility toggle
- ✅ Client-side form validation
- ✅ Firebase Security Rules (configure in Firebase Console)
- ✅ Environment variables for sensitive data

### Recommended Next Steps

1. **Firestore Security Rules**
   ```firestore
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId} {
         allow read: if request.auth.uid == userId;
         allow update: if request.auth.uid == userId;
         allow delete: if request.auth.uid == userId;
       }
     }
   }
   ```

2. **Password Reset Flow**
   - Implement forgot password functionality
   - Send password reset emails

3. **Email Verification**
   - Send verification emails on signup
   - Prevent unverified users from accessing features

4. **MFA/2FA**
   - Implement multi-factor authentication
   - Use Firebase Phone Auth or TOTP

5. **Session Management**
   - Set auth token expiration
   - Implement token refresh logic
   - Add logout on inactivity

## Troubleshooting

### Issue: "Firebase not initialized"
**Solution:** Ensure environment variables are set and `.env.local` is created.

### Issue: "User not found" on valid email
**Solution:** Verify user exists in Firebase Authentication console.

### Issue: Login works but dashboard shows loading infinitely
**Solution:** Check browser console for errors. Ensure Firestore rules allow read access.

### Issue: Can't save environment variables
**Solution:** Restart dev server after creating `.env.local` file.

## File Locations

```
src/
├── app/
│   ├── layout.tsx (AuthProvider wrapper)
│   ├── login/
│   │   └── page.tsx
│   └── dashboard/
│       └── page.tsx
├── components/
│   ├── Header.tsx (logout button)
│   └── LoginForm.tsx
├── context/
│   └── AuthContext.tsx
├── lib/
│   └── firebase.ts
└── i18n/
    └── locales/
        ├── en.json (login translations)
        ├── de.json
        └── es.json
```

## Development

### Start Dev Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
npm start
```

### Test Authentication Locally
1. Create `.env.local` with Firebase credentials
2. Run `npm run dev`
3. Navigate to `http://localhost:3000/login`
4. Use test credentials to login

## Next Features to Implement

1. **Sign Up Page** - Allow new user registration
2. **Password Reset** - Implement forgot password flow
3. **Email Verification** - Verify email addresses
4. **Social Login** - Google, GitHub OAuth integration
5. **Profile Settings** - Allow users to update profile
6. **Admin Dashboard** - Role-based admin panel
7. **Session Timeout** - Auto logout after inactivity
8. **Account Recovery** - Multi-step account recovery

## Support & Documentation

- [Firebase Authentication Docs](https://firebase.google.com/docs/auth)
- [Next.js Documentation](https://nextjs.org/docs)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [React Context API](https://react.dev/reference/react/useContext)

---

**Last Updated:** January 6, 2026
**Version:** 1.0
**Status:** Production Ready

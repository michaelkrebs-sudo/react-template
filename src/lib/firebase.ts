/**
 * FILE: src/lib/firebase.ts
 * DESCRIPTION: Firebase SDK initialization and configuration
 * PURPOSE: Initialize Firebase with authentication and Firestore for the Nexachron application
 * DEPENDENCIES: firebase
 * FEATURES: Authentication service initialization, Firebase app instance
 * LAST MODIFIED: January 6, 2026
 */

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDcF2akUQpYq8V_71Tuq3WSa-1ORMEqupI",
  authDomain: "nexachron-37f34.firebaseapp.com",
  projectId: "nexachron-37f34",
  storageBucket: "nexachron-37f34.firebasestorage.app",
  messagingSenderId: "92221433728",
  appId: "1:92221433728:web:b222cf43a6f62d70f3c365",
  measurementId: "G-5XFDSPBQW0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);

// Initialize Firestore Database
export const db = getFirestore(app);

export default app;

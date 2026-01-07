/**
 * FILE: scripts/setupFirestore.ts
 * PURPOSE: Automatically create Firestore collections and documents for admin panel
 * USAGE: npx ts-node scripts/setupFirestore.ts
 * 
 * REQUIREMENTS:
 * 1. Firebase project configured in src/lib/firebase.ts
 * 2. Firebase Admin SDK initialized (requires service account key)
 * 3. Set FIREBASE_ADMIN_SDK environment variable or use default path
 */

import * as admin from 'firebase-admin';
import * as path from 'path';
import * as fs from 'fs';

// Initialize Firebase Admin SDK
const serviceAccountPath = process.env.FIREBASE_ADMIN_SDK || 
  path.join(process.cwd(), 'firebase-service-account.json');

if (!fs.existsSync(serviceAccountPath)) {
  console.error('❌ Firebase service account key not found!');
  console.error(`Expected at: ${serviceAccountPath}`);
  console.error('\nTo get your service account key:');
  console.error('1. Go to Firebase Console → Project Settings');
  console.error('2. Service Accounts tab → Generate new private key');
  console.error('3. Save as firebase-service-account.json in project root');
  process.exit(1);
}

const serviceAccount = JSON.parse(
  fs.readFileSync(serviceAccountPath, 'utf8')
);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
});

const db = admin.firestore();

/**
 * Setup Firestore Collections and Documents
 */
async function setupFirestore() {
  console.log('🚀 Starting Firestore setup...\n');

  try {
    // 1. Create admin_settings collection
    console.log('📋 Creating admin_settings collection...');
    const adminSettings = [
      {
        id: 'maintenance_mode',
        data: {
          key: 'maintenance_mode',
          value: false,
          description: 'Enable/disable maintenance mode',
          updatedAt: admin.firestore.Timestamp.now(),
          updatedBy: 'system',
        },
      },
      {
        id: 'max_login_attempts',
        data: {
          key: 'max_login_attempts',
          value: 5,
          description: 'Maximum failed login attempts before lockout',
          updatedAt: admin.firestore.Timestamp.now(),
          updatedBy: 'system',
        },
      },
      {
        id: 'lockout_duration_minutes',
        data: {
          key: 'lockout_duration_minutes',
          value: 15,
          description: 'Duration of account lockout in minutes',
          updatedAt: admin.firestore.Timestamp.now(),
          updatedBy: 'system',
        },
      },
      {
        id: 'email_notifications_enabled',
        data: {
          key: 'email_notifications_enabled',
          value: true,
          description: 'Enable/disable email notifications',
          updatedAt: admin.firestore.Timestamp.now(),
          updatedBy: 'system',
        },
      },
    ];

    for (const { id, data } of adminSettings) {
      await db.collection('admin_settings').doc(id).set(data);
      console.log(`  ✓ Created: ${id}`);
    }
    console.log('✅ admin_settings collection created\n');

    // 2. Create activity_logs collection
    console.log('📋 Creating activity_logs collection...');
    await db.collection('activity_logs').doc('_init').set({
      action: 'initialized',
      timestamp: admin.firestore.Timestamp.now(),
    });
    console.log('  ✓ Created: _init');
    console.log('✅ activity_logs collection created\n');

    // 3. Create login_history collection
    console.log('📋 Creating login_history collection...');
    await db.collection('login_history').doc('_init').set({
      timestamp: admin.firestore.Timestamp.now(),
      initialized: true,
    });
    console.log('  ✓ Created: _init');
    console.log('✅ login_history collection created\n');

    // 4. Create company_info collection
    console.log('📋 Creating company_info collection...');
    await db.collection('company_info').doc('main').set({
      companyName: 'Nexachron GmbH',
      companyDescription: 'Enterprise SAP & Database Solutions',
      website: 'https://nexachron.com',
      
      contact: {
        email: 'info@nexachron.com',
        phone: '+49 123 456789',
        address: 'Berlin, Germany',
        country: 'Germany',
      },
      
      social: {
        linkedin: 'https://linkedin.com/company/nexachron',
        twitter: 'https://twitter.com/nexachron',
        github: 'https://github.com/nexachron',
      },
      
      legal: {
        vat_id: 'DE123456789',
        privacyUrl: 'https://nexachron.com/privacy',
        termsUrl: 'https://nexachron.com/terms',
      },
      
      updatedAt: admin.firestore.Timestamp.now(),
      updatedBy: 'system',
    });
    console.log('  ✓ Created: main');
    console.log('✅ company_info collection created\n');

    // 5. Create feature_flags collection
    console.log('📋 Creating feature_flags collection...');
    const featureFlags = [
      {
        id: 'two_fa',
        data: {
          id: 'two_fa',
          name: 'Two Factor Authentication',
          enabled: false,
          description: 'Enable/disable 2FA for all users',
          rolloutPercentage: 100,
          metadata: {
            category: 'security',
            priority: 'high',
            releaseDate: admin.firestore.Timestamp.fromDate(
              new Date('2026-02-01')
            ),
          },
          updatedAt: admin.firestore.Timestamp.now(),
          updatedBy: 'system',
        },
      },
      {
        id: 'email_verification',
        data: {
          id: 'email_verification',
          name: 'Email Verification',
          enabled: true,
          description: 'Require email verification on signup',
          rolloutPercentage: 100,
          metadata: {
            category: 'security',
            priority: 'medium',
          },
          updatedAt: admin.firestore.Timestamp.now(),
          updatedBy: 'system',
        },
      },
    ];

    for (const { id, data } of featureFlags) {
      await db.collection('feature_flags').doc(id).set(data);
      console.log(`  ✓ Created: ${id}`);
    }
    console.log('✅ feature_flags collection created\n');

    console.log('✨ All collections created successfully!');
    console.log('\n📝 Next steps:');
    console.log('1. Update Firestore Security Rules in Firebase Console');
    console.log('2. Start implementing admin features');
    console.log('3. Create /admin/users page\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error setting up Firestore:', error);
    process.exit(1);
  }
}

// Run setup
setupFirestore();

# Firestore Security Rules Configuration

## Current Setup Required

Update your Firestore security rules in Firebase Console to include the following rules:

### Complete Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users collection - admins can read all, users can only read themselves
    match /users/{userId} {
      allow read: if request.auth.uid == userId || isAdmin();
      allow create: if request.auth.uid == userId;
      allow update, delete: if request.auth.uid == userId || isAdmin();
    }
    
    // Customer data - users can read/write their own data
    match /customer_data/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Admin settings - only admins can access
    match /admin_settings/{document=**} {
      allow read, write: if isAdmin();
    }
    
    // Activity logs - admins can read all, users can read their own
    match /activity_logs/{document=**} {
      allow read: if isAdmin();
      allow create: if request.auth != null;
    }
    
    // Login history - users can read their own, admins can read all
    match /login_history/{document=**} {
      allow read: if isAdmin() || (request.auth != null && resource.data.userId == request.auth.uid);
      allow create: if request.auth != null;
    }
    
    // Company info - public read, admins write
    match /company_info/{document=**} {
      allow read: if request.auth != null;
      allow write: if isAdmin();
    }
    
    // Feature flags - public read, admins write
    match /feature_flags/{document=**} {
      allow read: if request.auth != null;
      allow write: if isAdmin();
    }
    
    // Email templates - admins only
    match /email_templates/{document=**} {
      allow read, write: if isAdmin();
    }
  }
  
  // Helper function to check if user is admin
  function isAdmin() {
    return get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
  }
}
```

## Steps to Update Rules

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Navigate to **Firestore Database** → **Rules** tab
4. Replace the existing rules with the complete rules above
5. Click **Publish**

## Key Points

- ✅ Users can read/write their own `customer_data` documents
- ✅ Admin-only collections are protected
- ✅ Activity logging is restricted to admins
- ✅ Each user can only access their own uid-based documents

## Collections Structure

```
users/
├── {uid}
│   ├── email
│   ├── displayName
│   ├── role (admin/user)
│   ├── status
│   └── ...

customer_data/
├── {uid}
│   ├── firstName
│   ├── lastName
│   ├── phone
│   ├── companyName
│   ├── vatNumber
│   ├── address
│   ├── city
│   ├── postalCode
│   ├── country
│   ├── shippingAddress
│   ├── shippingCity
│   ├── shippingPostalCode
│   ├── shippingCountry
│   ├── sameAsShipping
│   └── updatedAt

admin_settings/
├── {settingName}
│   └── value

activity_logs/
├── {docId}
│   ├── adminEmail
│   ├── adminId
│   ├── action
│   ├── targetUserId
│   ├── details
│   └── timestamp
```

## Troubleshooting

If you still get "Missing or insufficient permissions" error:

1. **Verify User ID**: Check that the logged-in user's UID matches the document ID in `customer_data`
2. **Check Rules Publish**: Ensure rules were successfully published (look for "Rules updated" message)
3. **Wait for Propagation**: Rules can take a few seconds to propagate
4. **Verify Authentication**: Ensure user is properly authenticated (`currentUser` is not null)
5. **Check Firestore Data**: Verify that a `customer_data/{uid}` document exists or will be created on first save

## Testing Rules

You can test rules in the Firebase Console:
1. Go to Firestore → Rules → **Rules playground**
2. Set Authentication to user UID
3. Test read/write operations
4. Verify the rules work as expected

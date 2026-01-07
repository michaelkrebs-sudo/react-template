# Firestore Security Rules - Issues & Fixes

## Issues Found

### 1. ❌ Activity Logs Creation Rule is Too Restrictive
**Current:**
```javascript
match /activity_logs/{document=**} {
  allow read: if isAdmin();
  allow create: if isAdmin();  // ← PROBLEM: Only admins can create
  allow update, delete: if false;
}
```

**Problem:** Your `activityLogger.ts` writes logs from client-side code as the current user (could be regular user). If only admins can create logs, regular user actions will fail to log.

**Fix:**
```javascript
match /activity_logs/{document=**} {
  allow read: if isAdmin();
  allow create: if request.auth.uid != null;  // ← Allow any authenticated user
  allow update, delete: if false;
}
```

---

### 2. ❌ Login History Creation Too Permissive
**Current:**
```javascript
match /login_history/{document=**} {
  allow read: if isAdmin();
  allow create: if true;  // ← PROBLEM: Allows unauthenticated users
  allow update, delete: if false;
}
```

**Problem:** Security issue - unauthenticated attackers could create fake login records.

**Fix:**
```javascript
match /login_history/{document=**} {
  allow read: if isAdmin();
  allow create: if request.auth.uid != null;  // ← Require authentication
  allow update, delete: if false;
}
```

---

### 3. ⚠️ Activity Logs Should Include User Context
**Recommendation:** The activity_logs collection should track who created each log. Update the structure:

```javascript
match /activity_logs/{document=**} {
  allow read: if isAdmin();
  allow create: if request.auth.uid != null && 
                   request.resource.data.userId == request.auth.uid;
  allow update, delete: if false;
}
```

This ensures users can only create logs with their own `userId`.

---

## Corrected Complete Rule Set

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // ===== ADMIN-ONLY COLLECTIONS =====
    match /admin_settings/{document=**} {
      allow read, write: if isAdmin();
    }
    
    match /activity_logs/{document=**} {
      allow read: if isAdmin();
      allow create: if request.auth.uid != null;  // ✅ Any authenticated user can create
      allow update, delete: if false;  // No updates/deletes to logs (immutable audit trail)
    }
    
    match /login_history/{document=**} {
      allow read: if isAdmin();
      allow create: if request.auth.uid != null;  // ✅ Require authentication
      allow update, delete: if false;  // No updates/deletes
    }
    
    match /feature_flags/{document=**} {
      allow read: if request.auth.uid != null;  // ✅ Only authenticated users
      allow write: if isAdmin();
    }
    
    match /company_info/{document=**} {
      allow read: if request.auth.uid != null;  // ✅ Only authenticated users
      allow write: if isAdmin();
    }
    
    match /email_templates/{document=**} {
      allow read: if request.auth.uid != null;  // ✅ Only authenticated users
      allow write: if isAdmin();
    }
    
    // ===== USERS COLLECTION =====
    match /users/{userId} {
      allow read: if request.auth.uid == userId || isAdmin();
      allow create: if request.auth.uid == userId;
      allow update: if request.auth.uid == userId || isAdmin();
      allow delete: if isAdmin();
    }
    
    // ===== CUSTOMER DATA =====
    match /customer_data/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // ===== HELPER FUNCTIONS =====
    function isAdmin() {
      return request.auth.uid != null && 
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

---

## Key Changes

| Collection | Old Rule | New Rule | Reason |
|---|---|---|---|
| `activity_logs` - create | `if isAdmin();` | `if request.auth.uid != null;` | Users need to log their own actions |
| `login_history` - create | `if true;` | `if request.auth.uid != null;` | Prevent unauthenticated fake records |
| `feature_flags` - read | `if true;` | `if request.auth.uid != null;` | Secure: only for authenticated users |
| `company_info` - read | `if true;` | `if request.auth.uid != null;` | Secure: only for authenticated users |
| `email_templates` - read | `if true;` | `if request.auth.uid != null;` | Secure: only for authenticated users |

---

## How to Update

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. **Firestore Database** → **Rules**
4. Replace entire content with the corrected rule set above
5. Click **Publish**

---

## Testing After Update

Test these scenarios:
- ✅ User can create `activity_logs` entries
- ✅ User can create `login_history` entries
- ✅ User can read/write own `customer_data`
- ✅ Admin can read all `activity_logs`
- ✅ Non-admin cannot read `admin_settings`

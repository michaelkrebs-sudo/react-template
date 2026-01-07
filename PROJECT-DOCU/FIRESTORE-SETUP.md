# Firestore Setup Guide

Schritt-für-Schritt Anleitung zum Erstellen der notwendigen Firestore Collections und Dokumente.

## 🚀 Quick Start - Collections erstellen

### 1. **admin_settings** Collection

Gehe zu: **Firebase Console → Firestore Database**

Klicke auf "Create Collection" und erstelle folgende Dokumente:

#### Document 1: `maintenance_mode`
```
Field Name        | Type    | Value
key              | String  | "maintenance_mode"
value            | Boolean | false
description      | String  | "Enable/disable maintenance mode"
updatedAt        | Timestamp | (Auto-set to now)
updatedBy        | String  | "system"
```

#### Document 2: `max_login_attempts`
```
Field Name        | Type    | Value
key              | String  | "max_login_attempts"
value            | Number  | 5
description      | String  | "Maximum failed login attempts before lockout"
updatedAt        | Timestamp | (Auto-set to now)
updatedBy        | String  | "system"
```

#### Document 3: `lockout_duration_minutes`
```
Field Name        | Type    | Value
key              | String  | "lockout_duration_minutes"
value            | Number  | 15
description      | String  | "Duration of account lockout in minutes"
updatedAt        | Timestamp | (Auto-set to now)
updatedBy        | String  | "system"
```

#### Document 4: `email_notifications_enabled`
```
Field Name        | Type    | Value
key              | String  | "email_notifications_enabled"
value            | Boolean | true
description      | String  | "Enable/disable email notifications"
updatedAt        | Timestamp | (Auto-set to now)
updatedBy        | String  | "system"
```

---

### 2. **activity_logs** Collection

Klicke auf "Create Collection" → Name: `activity_logs`

⚠️ **Erstelle ein Dummy-Dokument zum Initialisieren:**

#### Document: `_init`
```
Field Name        | Type    | Value
action           | String  | "initialized"
timestamp        | Timestamp | (Auto-set to now)
```

> Später werden activity logs automatisch vom Code geschrieben

---

### 3. **login_history** Collection

Klicke auf "Create Collection" → Name: `login_history`

⚠️ **Erstelle ein Dummy-Dokument zum Initialisieren:**

#### Document: `_init`
```
Field Name        | Type    | Value
timestamp        | Timestamp | (Auto-set to now)
initialized      | Boolean | true
```

> Später werden login records automatisch vom Code geschrieben

---

### 4. **company_info** Collection

Klicke auf "Create Collection" → Name: `company_info`

#### Document: `main`
```
Field Name              | Type    | Value
companyName            | String  | "Nexachron GmbH"
companyDescription     | String  | "Enterprise SAP & Database Solutions"
website                | String  | "https://nexachron.com"

contact.email          | String  | "info@nexachron.com"
contact.phone          | String  | "+49 123 456789"
contact.address        | String  | "Berlin, Germany"
contact.country        | String  | "Germany"

social.linkedin        | String  | "https://linkedin.com/company/nexachron"
social.twitter         | String  | "https://twitter.com/nexachron"
social.github          | String  | "https://github.com/nexachron"

legal.vat_id           | String  | "DE123456789"
legal.privacyUrl       | String  | "https://nexachron.com/privacy"
legal.termsUrl         | String  | "https://nexachron.com/terms"

updatedAt              | Timestamp | (Auto-set to now)
updatedBy              | String  | "system"
```

---

### 5. **feature_flags** Collection

Klicke auf "Create Collection" → Name: `feature_flags`

#### Document: `two_fa`
```
Field Name              | Type    | Value
id                     | String  | "two_fa"
name                   | String  | "Two Factor Authentication"
enabled                | Boolean | false
description            | String  | "Enable/disable 2FA for all users"
rolloutPercentage      | Number  | 100

metadata.category      | String  | "security"
metadata.priority      | String  | "high"
metadata.releaseDate   | Timestamp | (Set to future date)

updatedAt              | Timestamp | (Auto-set to now)
updatedBy              | String  | "system"
```

#### Document: `email_verification`
```
Field Name              | Type    | Value
id                     | String  | "email_verification"
name                   | String  | "Email Verification"
enabled                | Boolean | true
description            | String  | "Require email verification on signup"
rolloutPercentage      | Number  | 100

metadata.category      | String  | "security"
metadata.priority      | String  | "medium"

updatedAt              | Timestamp | (Auto-set to now)
updatedBy              | String  | "system"
```

---

## 🔐 Firestore Security Rules

Gehe zu: **Firebase Console → Firestore → Rules**

Ersetze den bestehenden Code mit:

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
      allow create: if isAdmin();  // Admins can only create logs
      allow update, delete: if false;  // No updates/deletes to logs
    }
    
    match /login_history/{document=**} {
      allow read: if isAdmin();
      allow create: if true;  // Anyone can create login records (system)
      allow update, delete: if false;  // No updates/deletes
    }
    
    match /feature_flags/{document=**} {
      allow read: if true;  // Public read
      allow write: if isAdmin();
    }
    
    match /company_info/{document=**} {
      allow read: if true;  // Public read
      allow write: if isAdmin();
    }
    
    match /email_templates/{document=**} {
      allow read: if true;  // Public read
      allow write: if isAdmin();
    }
    
    // ===== USERS COLLECTION =====
    match /users/{userId} {
      allow read: if request.auth.uid == userId || isAdmin();
      allow create: if request.auth.uid == userId;
      allow update: if request.auth.uid == userId || isAdmin();
      allow delete: if isAdmin();
    }
    
    // ===== HELPER FUNCTIONS =====
    function isAdmin() {
      return request.auth.uid != null && 
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

**Klicke auf "Publish"** um die Rules zu speichern.

---

## ✅ Checkliste

- [ ] `admin_settings` Collection mit 4 Dokumenten erstellt
- [ ] `activity_logs` Collection mit Dummy-Dokument erstellt
- [ ] `login_history` Collection mit Dummy-Dokument erstellt
- [ ] `company_info` Collection mit `main` Dokument erstellt
- [ ] `feature_flags` Collection mit 2 Dokumenten erstellt
- [ ] Firestore Security Rules aktualisiert und published

---

## 📝 Nächste Schritte

Nach dem Setup sind die Collections ready für die Admin-Funktionen:

1. ✅ Firestore Setup (du bist hier)
2. → Activity Logger implementieren (src/lib/activityLogger.ts)
3. → User List Page erstellen (/admin/users)
4. → User Status Change implementieren

---

**Last Updated:** January 7, 2026

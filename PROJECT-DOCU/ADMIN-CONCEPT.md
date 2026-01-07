# Admin Panel - Konzept & Datenbankstruktur

## ⚠️ Important Note
**Admin pages and all admin functions are ENGLISH ONLY.** No i18n/translations are used for admin pages. This is a design decision to ensure consistency and avoid translation overhead for internal tools.

## 🎯 Admin Features & Anforderungen

### 1. **Dashboard Overview**
- Benutzerstatistiken (Total Users, Active Users, New Today)
- Systemstatus (Server Health, Database Status)
- Recent Activities (Letzte Logins, Registrierungen)
- Quick Stats Cards

### 2. **User Management**
- **User List**: Alle registrierten Benutzer anzeigen
  - Email, Status, Role, Registrierungsdatum, Last Login
  - Sortierung & Filtering
  - Suchfunktion
  
- **User Details**: Individual user anschauen
  - Profil-Information
  - Status ändern (active/inactive/suspended)
  - Role ändern (user/admin)
  - Login-History
  
- **User Actions**:
  - Benutzer deaktivieren/aktivieren
  - Admin-Rechte vergeben/entziehen
  - Benutzer löschen (mit Bestätigung)
  - Password Reset Link verschicken

### 3. **System Settings**
- **App Configuration**:
  - Maintenance Mode an/aus
  - Feature Flags (welche Features sind aktiv?)
  - Email Notifications aktivieren/deaktivieren
  
- **Security Settings**:
  - Firestore Security Rules Management
  - Rate Limiting konfigurieren
  - Login Attempts Limits
  
- **Company Info**:
  - Firmenname, Logo, Beschreibung
  - Kontaktinformationen
  - Legal/Privacy Policy Text

### 4. **Analytics & Reporting**
- **User Analytics**:
  - Registrierungen pro Tag/Woche/Monat
  - Active Users Timeline
  - User Retention
  
- **System Analytics**:
  - Login Success/Fail Rates
  - Error Logs
  - API Usage (falls API später)
  
- **Reports**:
  - Daily/Weekly Summary Reports
  - Export to CSV/PDF

### 5. **Activity Logging**
- Audit Trail für alle Admin-Aktionen
- Wer hat was wann gemacht?
- Security Events Log

### 6. **Content Management** (optional für Zukunft)
- Blog Posts verwalten
- Service Descriptions ändern
- FAQ Management

---

## 📊 Firestore Collection Structure

### **1. `users` Collection**
```firestore
users/{uid}
{
  // Authentication Info
  email: "admin@example.com",
  uid: "user123abc",
  createdAt: Timestamp(2026-01-07),
  updatedAt: Timestamp(2026-01-07),
  
  // Profile Info
  displayName: "Admin User",
  photoURL: "https://...",
  phoneNumber: "+49 123 456789",
  
  // Status & Role
  status: "active",  // active, inactive, suspended
  role: "admin",     // user, admin, moderator (future)
  
  // Metadata
  lastLoginAt: Timestamp(2026-01-07T14:30:00),
  loginCount: 42,
  isEmailVerified: true,
  
  // Additional
  preferences: {
    language: "en",
    emailNotifications: true,
    theme: "light"
  }
}
```

**Indexes needed:**
- status (for filtering)
- role (for filtering)
- createdAt (for sorting)
- lastLoginAt (for analytics)

---

### **2. `admin_settings` Collection**
```firestore
admin_settings/{settingKey}
{
  key: "maintenance_mode",
  value: false,
  updatedBy: "admin@example.com",
  updatedAt: Timestamp(2026-01-07),
  description: "Enable/disable maintenance mode"
}

Example Settings:
- maintenance_mode: boolean
- max_login_attempts: number
- lockout_duration_minutes: number
- enable_email_notifications: boolean
- app_version: string
- support_email: string
```

---

### **3. `activity_logs` Collection**
```firestore
activity_logs/{logId}
{
  id: "log123",
  timestamp: Timestamp(2026-01-07T14:30:00),
  
  // Actor (wer hat es gemacht)
  adminEmail: "admin@example.com",
  adminUid: "admin123",
  
  // Action Details
  action: "user_status_changed",  // user_created, user_deleted, role_changed, etc.
  targetUserId: "user456",
  targetUserEmail: "user@example.com",
  
  // Changes
  changes: {
    old: { status: "active" },
    new: { status: "inactive" }
  },
  
  // Meta
  ipAddress: "192.168.1.1",
  userAgent: "Mozilla/5.0...",
  description: "User account disabled"
}
```

**Indexes needed:**
- timestamp (for sorting/filtering)
- adminUid (for audit trails)
- action (for filtering by action type)

---

### **4. `login_history` Collection** (optional but recommended)
```firestore
login_history/{historyId}
{
  id: "history123",
  userId: "user123",
  email: "user@example.com",
  timestamp: Timestamp(2026-01-07T14:30:00),
  
  // Login Details
  success: true,
  reason: "success",  // success, wrong_password, user_not_found, too_many_attempts
  
  // Device Info
  ipAddress: "192.168.1.1",
  userAgent: "Mozilla/5.0...",
  browser: "Chrome",
  os: "Windows",
  
  // Location (future: geo-ip)
  country: "Germany",
  city: "Berlin"
}
```

**Indexes needed:**
- userId, timestamp (for user login timeline)
- timestamp (for daily analytics)
- success (for failure rate analytics)

---

### **5. `company_info` Collection** (Single Document)
```firestore
company_info/main
{
  companyName: "Nexachron GmbH",
  companyDescription: "Enterprise SAP & Database Solutions",
  logo: "https://...",
  website: "https://nexachron.com",
  
  contact: {
    email: "info@nexachron.com",
    phone: "+49 123 456789",
    address: "123 Main St, Berlin",
    country: "Germany"
  },
  
  social: {
    linkedin: "https://linkedin.com/company/...",
    twitter: "https://twitter.com/...",
    github: "https://github.com/..."
  },
  
  legal: {
    privacyPolicyUrl: "https://...",
    termsOfServiceUrl: "https://...",
    vat_id: "DE123456789"
  },
  
  updatedAt: Timestamp(2026-01-07),
  updatedBy: "admin@example.com"
}
```

---

### **6. `feature_flags` Collection** (optional)
```firestore
feature_flags/{featureId}
{
  id: "feature_two_fa",
  name: "Two Factor Authentication",
  enabled: false,
  description: "Enable/disable 2FA for all users",
  rolloutPercentage: 100,  // For gradual rollout
  
  metadata: {
    category: "security",
    priority: "high",
    releaseDate: Timestamp(2026-02-01)
  },
  
  updatedAt: Timestamp(2026-01-07),
  updatedBy: "admin@example.com"
}
```

---

### **7. `email_templates` Collection** (future)
```firestore
email_templates/{templateId}
{
  id: "password_reset",
  name: "Password Reset Email",
  subject: "Reset Your Password",
  body: "<html>...</html>",
  variables: ["userName", "resetLink", "expiryTime"],
  
  createdAt: Timestamp(2026-01-07),
  updatedAt: Timestamp(2026-01-07),
  updatedBy: "admin@example.com"
}
```

---

## 🔐 Firestore Security Rules für Admin

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Admin-only collections
    match /admin_settings/{document=**} {
      allow read, write: if isAdmin();
    }
    
    match /activity_logs/{document=**} {
      allow read: if isAdmin();
      allow create: if isAdmin();  // Admins can only create logs
    }
    
    match /company_info/{document=**} {
      allow read: if true;  // Public read
      allow write: if isAdmin();
    }
    
    match /feature_flags/{document=**} {
      allow read: if true;  // Public read
      allow write: if isAdmin();
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if request.auth.uid == userId || isAdmin();
      allow write: if request.auth.uid == userId || isAdmin();
    }
    
    // Helper function
    function isAdmin() {
      return request.auth.uid != null && 
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

---

## 📋 Implementation Roadmap

### **Phase 1 (MVP - Now)**
- [x] Admin Auth & Role-based Access
- [ ] User List View (basic table)
- [ ] User Status Change (active/inactive)
- [ ] Activity Log (basic logging)

### **Phase 2 (Core Features)**
- [ ] User Details Page
- [ ] Role Management (change user role)
- [ ] Admin Settings Page
- [ ] Analytics Dashboard
- [ ] Login History View

### **Phase 3 (Advanced)**
- [ ] User Deletion with Confirmation
- [ ] CSV Export
- [ ] Email Template Management
- [ ] Feature Flags Management
- [ ] Advanced Search & Filtering

### **Phase 4 (Future)**
- [ ] 2FA Management
- [ ] IP Whitelist/Blacklist
- [ ] Automated Compliance Reports
- [ ] API Rate Limiting Dashboard

---

## 🚀 DB Setup Instructions

### Create Collections in Firestore Console:

1. **users** (already exists)
2. **admin_settings** - Add initial settings:
   ```
   Document: maintenance_mode
   - key: "maintenance_mode"
   - value: false
   
   Document: max_login_attempts
   - key: "max_login_attempts"
   - value: 5
   
   Document: lockout_duration_minutes
   - key: "lockout_duration_minutes"
   - value: 15
   ```

3. **activity_logs** - Create empty (will be populated by code)

4. **login_history** - Create empty (will be populated by code)

5. **company_info** - Add single document:
   ```
   Document: main
   - companyName: "Nexachron GmbH"
   - companyDescription: "..."
   - contact: { email: "...", phone: "..." }
   - legal: { vat_id: "DE123456789" }
   ```

6. **feature_flags** - Add initial flags:
   ```
   Document: two_fa
   - name: "Two Factor Authentication"
   - enabled: false
   ```

---

## 📱 Admin Pages to Create

1. **`/admin`** - Dashboard (overview)
2. **`/admin/users`** - User Management List
3. **`/admin/users/[id]`** - User Details & Edit
4. **`/admin/settings`** - System Settings
5. **`/admin/analytics`** - Analytics Dashboard
6. **`/admin/activity-logs`** - Activity Audit Trail
7. **`/admin/login-history`** - Login History Viewer

---

## 🎨 Admin UI Components Needed

- AdminLayout (sidebar + header)
- UserTable (with sorting, filtering, pagination)
- UserDetailCard
- SettingsForm
- ActivityLogViewer
- AnalyticsChart
- DashboardCard
- StatusBadge
- ConfirmationDialog
- FileExporter (CSV)

---

**Last Updated:** January 7, 2026  
**Status:** Concept Draft - Ready for Implementation

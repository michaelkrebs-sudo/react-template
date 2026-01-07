# Firebase Setup Script - Quick Start

## 🚀 Automatisches Setup statt manuell!

Verwende dieses Script, um alle Firestore Collections automatisch zu erstellen.

---

## 📋 Schritt 1: Service Account Key herunterladen

1. Öffne **Firebase Console** → Dein Projekt
2. Gehe zu **Project Settings** (⚙️ Zahnrad oben rechts)
3. Klicke auf Tab **"Service Accounts"**
4. Klicke **"Generate new private key"**
5. Speichere die JSON-Datei als **`firebase-service-account.json`** im **Projekt-Root**

```
react-template/
├── firebase-service-account.json  ← hier speichern!
├── src/
├── scripts/
└── package.json
```

---

## 🔧 Schritt 2: Dependencies installieren

```bash
npm install firebase-admin
npm install --save-dev ts-node @types/node
```

---

## 🏃 Schritt 3: Setup Script ausführen

```bash
npx ts-node scripts/setupFirestore.ts
```

Das Script wird:
- ✅ `admin_settings` Collection mit 4 Dokumenten erstellen
- ✅ `activity_logs` Collection initialisieren
- ✅ `login_history` Collection initialisieren
- ✅ `company_info` Collection mit main Document erstellen
- ✅ `feature_flags` Collection mit 2 Dokumenten erstellen

---

## ⚠️ WICHTIG: Firestore Security Rules

Nachdem das Script fertig ist, **manuell** die Security Rules aktualisieren:

1. Firebase Console → **Firestore Database**
2. Gehe zu **Rules** Tab
3. Ersetze alles mit dem Code aus [FIRESTORE-SETUP.md](FIRESTORE-SETUP.md#-firestore-security-rules)
4. Klicke **"Publish"**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Admin-only collections
    match /admin_settings/{document=**} {
      allow read, write: if isAdmin();
    }
    
    // ... (siehe FIRESTORE-SETUP.md)
  }
}
```

---

## ✅ Fertig!

Nach dem Script + Security Rules sind alle Collections ready für die Admin-Features:

1. ✅ Firestore Collections erstellt
2. ✅ Security Rules configured
3. → Nächste: Activity Logger implementieren
4. → Dann: /admin/users Page erstellen

---

## 🐛 Troubleshooting

### "firebase-service-account.json not found"
- Hast du die JSON-Datei wirklich als `firebase-service-account.json` im root gespeichert?
- Pfad-Check: Projektroot (gleich neben `package.json`)

### "Permission denied"
- Security Rules sind noch nicht aktualisiert
- Gehe zu Firebase Console → Firestore → Rules → Publish der neuen Rules

### "Module not found"
```bash
npm install firebase-admin ts-node @types/node
```

---

**Last Updated:** January 7, 2026

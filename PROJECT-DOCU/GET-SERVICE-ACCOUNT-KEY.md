# 🔑 Service Account Key herunterladen

## Schritt 1: Firebase Console öffnen

1. Gehe zu **https://console.firebase.google.com/**
2. Klicke auf dein **Projekt**
3. Klicke oben rechts auf das **⚙️ Zahnrad → Project Settings**

## Schritt 2: Service Account Key generieren

1. Klicke auf den Tab **"Service Accounts"**
2. Wähle die Sprache **Node.js** aus (sollte schon selected sein)
3. Klicke auf **"Generate new private key"**
4. Ein Modal öffnet sich - klicke **"Generate Key"**
5. Eine JSON-Datei wird heruntergeladen

## Schritt 3: JSON-Datei speichern

1. Speichere die heruntergeladene Datei als **`firebase-service-account.json`**
2. **WICHTIG**: Im **Projekt-Root** speichern (gleich neben `package.json`):

```
react-template/
├── firebase-service-account.json  ← HIER!
├── src/
├── scripts/
├── package.json
├── tsconfig.json
└── ...
```

## Schritt 4: Script ausführen

Sobald die Datei gespeichert ist, führe aus:

```bash
npx ts-node scripts/setupFirestore.ts
```

Das Script wird alle Collections automatisch erstellen! ✨

---

⚠️ **HINWEIS**: Die `firebase-service-account.json` **NIEMALS in Git committen**!
Sie ist bereits in `.gitignore` - aber achte darauf!

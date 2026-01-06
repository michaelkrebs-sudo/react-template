# MCP i18n Server - Usage Guide

## 📋 Table of Contents
1. [Quick Start](#quick-start)
2. [Setup Instructions](#setup-instructions)
3. [Tool Reference](#tool-reference)
4. [Examples](#examples)
5. [Troubleshooting](#troubleshooting)

---

## 🚀 Quick Start

The MCP i18n Server is now integrated into your React template at `mcpServer/`. It provides 7 powerful tools to manage your translations directly from VS Code.

### What You Can Do
- ✅ Add/update translations in all languages (en, de, es)
- ✅ View translation coverage statistics
- ✅ Find missing translations
- ✅ Search translations by content
- ✅ Export translations as JSON
- ✅ List all translation keys
- ✅ Retrieve individual translation values

---

## ⚙️ Setup Instructions

### Option 1: User Settings (Global - Recommended)

1. **Open VS Code Settings**
   - Press `Ctrl+Shift+P`
   - Type "Preferences: Open User Settings (JSON)"
   - Press Enter

2. **Add Server Configuration**
   ```json
   {
     "modelcontextprotocol": {
       "servers": {
         "i18n-server": {
           "type": "stdio",
           "command": "node",
           "args": ["c:\\Users\\D033694\\OneDrive - SAP SE\\2-priv\\react-template\\mcpServer\\build\\index.js"]
         }
       }
     }
   }
   ```

3. **Restart VS Code**
   - Close and reopen VS Code completely

4. **Verify Setup**
   - Open MCP Inspector (Ctrl+Shift+P > "MCP Inspector")
   - You should see `i18n-server` listed with 7 tools

### Option 2: Workspace Settings (Project-Specific)

1. **Create `.vscode/settings.json` in react-template**
   ```bash
   # From PowerShell in the react-template directory
   New-Item -Path ".\.vscode" -ItemType Directory -Force
   ```

2. **Add Configuration**
   ```json
   {
     "modelcontextprotocol": {
       "servers": {
         "i18n-server": {
           "type": "stdio",
           "command": "node",
           "args": ["${workspaceFolder}/mcpServer/build/index.js"]
         }
       }
     }
   }
   ```

3. **Reload Workspace**
   - Press `Ctrl+Shift+P` > "Developer: Reload Window"

---

## 🛠️ Tool Reference

### 1. **get_translation**
Retrieve a translation value for a specific key and language.

**Parameters:**
- `key` (string): Translation key (e.g., "nav.home")
- `language` (string): Language code: "en", "de", or "es"

**Example:**
```
Key: "nav.home"
Language: "en"

Returns:
"Home"
```

---

### 2. **add_translation**
Add a new translation or update existing translations across all languages.

**Parameters:**
- `key` (string): Translation key
- `en` (string): English translation
- `de` (string): German translation
- `es` (string): Spanish translation

**Example:**
```
Key: "features.darkMode"
EN: "Dark Mode"
DE: "Dunkler Modus"
ES: "Modo Oscuro"

Result:
✓ Added translation for key "features.darkMode" in all languages
```

---

### 3. **get_translation_stats**
View translation coverage statistics for all or specific languages.

**Parameters:**
- `language` (string): "en", "de", "es", or "all"

**Example:**
```
Language: "all"

Returns:
Translation Coverage:
EN: 50/50 (100%)
DE: 50/50 (100%)
ES: 50/50 (100%)
```

---

### 4. **list_all_keys**
List all available translation keys.

**Parameters:**
- None required

**Example:**
```
Returns all keys such as:
- nav.home
- nav.about
- footer.copyright
- features.search
- etc.
```

---

### 5. **get_missing_translations**
Find which keys are missing translations in a specific language.

**Parameters:**
- `language` (string): "en", "de", or "es"

**Example:**
```
Language: "de"

Returns:
Missing translations for de:
- features.beta
- settings.advanced
```

---

### 6. **search_translations**
Search for translations by content (case-insensitive).

**Parameters:**
- `query` (string): Search term
- `language` (string, optional): "en", "de", or "es" (searches all if omitted)

**Example:**
```
Query: "button"
Language: "all"

Returns all translations containing "button"
```

---

### 7. **export_translations**
Export all translations as a single JSON file.

**Parameters:**
- None required

**Example:**
```
Returns JSON structure:
{
  "en": { ... all English translations ... },
  "de": { ... all German translations ... },
  "es": { ... all Spanish translations ... }
}
```

---

## 📚 Examples

### Scenario 1: Adding New Feature Translations

**Task:** Add translations for a new "premium" feature

**Steps:**
1. Open GitHub Copilot Chat (Cmd+Shift+L)
2. Type:
   ```
   @i18n-server add_translation key:"features.premium" en:"Premium Features" de:"Premium-Funktionen" es:"Características Premium"
   ```
3. Wait for confirmation ✓

**Result:** New key added to all three language files

---

### Scenario 2: Checking Translation Completeness

**Task:** Ensure all translations are complete

**Steps:**
1. Open Copilot Chat
2. Type:
   ```
   @i18n-server get_translation_stats language:"all"
   ```
3. Review coverage percentages

**Expected Result:**
```
EN: 50/50 (100%)
DE: 50/50 (100%)
ES: 50/50 (100%)
```

---

### Scenario 3: Finding Missing Translations

**Task:** Find what German translations are missing

**Steps:**
1. Open Copilot Chat
2. Type:
   ```
   @i18n-server get_missing_translations language:"de"
   ```

**Result:** List of keys without German translations (or "No missing translations!")

---

### Scenario 4: Searching for Specific Translations

**Task:** Find all translations containing "button"

**Steps:**
1. Open Copilot Chat
2. Type:
   ```
   @i18n-server search_translations query:"button" language:"all"
   ```

**Result:** All keys with "button" in their translation values

---

### Scenario 5: Getting a Single Translation

**Task:** Get the German translation for "nav.home"

**Steps:**
1. Open Copilot Chat
2. Type:
   ```
   @i18n-server get_translation key:"nav.home" language:"de"
   ```

**Result:**
```
"Startseite"
```

---

## 🐛 Troubleshooting

### Problem: Server Not Connecting

**Symptoms:**
- MCP Inspector shows no i18n-server
- Red error in Copilot Chat

**Solutions:**
1. Verify the path in settings.json exists:
   ```powershell
   Test-Path "c:\Users\D033694\OneDrive - SAP SE\2-priv\react-template\mcpServer\build\index.js"
   ```

2. Verify Node.js is installed:
   ```powershell
   node --version
   ```

3. Rebuild the server:
   ```powershell
   cd react-template/mcpServer
   npm install
   npx tsc
   ```

4. Restart VS Code completely (close all windows)

---

### Problem: "Tool not found" Error

**Symptoms:**
- Error when calling a tool
- Wrong tool name or parameters

**Solutions:**
1. Check tool name (case-sensitive)
2. Verify parameters match the reference above
3. Open MCP Inspector and verify all 7 tools are listed:
   - get_translation
   - add_translation
   - get_translation_stats
   - list_all_keys
   - get_missing_translations
   - search_translations
   - export_translations

---

### Problem: Changes Not Saving

**Symptoms:**
- Tool executes but files don't update
- "Permission denied" error

**Solutions:**
1. Check file permissions:
   ```powershell
   Get-Item "react-template\src\i18n\locales\en.json" | Select-Object FullName
   ```

2. Verify React app is not locking files (stop `npm run dev` if running)

3. Check server logs:
   ```powershell
   cd react-template/mcpServer
   npm run dev  # Run in development mode to see logs
   ```

---

### Problem: Tools Not Showing in Copilot Chat

**Symptoms:**
- Can't reference @i18n-server in chat
- @-mention shows no servers

**Solutions:**
1. Verify MCP Inspector is enabled:
   - Ctrl+Shift+P > "MCP Inspector"
   - i18n-server should be listed

2. Try in Copilot Chat:
   ```
   @i18n-server help
   ```

3. If still not working:
   - Reload window: Ctrl+Shift+P > "Developer: Reload Window"
   - Restart VS Code completely

---

## 📂 File Structure

```
react-template/
├── mcpServer/                  ← MCP Server (NEW)
│   ├── src/
│   │   └── index.ts           ← Server implementation (415 lines)
│   ├── build/
│   │   └── index.js           ← Compiled server (ready to run)
│   ├── package.json
│   ├── README.md              ← Technical documentation
│   ├── USAGE-GUIDE.md         ← This file
│   └── node_modules/
│
├── src/
│   ├── i18n/
│   │   ├── locales/
│   │   │   ├── en.json        ← English translations
│   │   │   ├── de.json        ← German translations
│   │   │   └── es.json        ← Spanish translations
│   │   ├── i18n.ts
│   │   └── useLanguage.ts
│   ├── components/
│   ├── app/
│   └── ...
│
├── .vscode/
│   └── settings.json          ← MCP server config (optional)
│
└── ...
```

---

## 💡 Tips & Best Practices

### 1. Keep Keys Organized
Use dot notation for hierarchical keys:
```
nav.home
nav.about
nav.contact
features.search
features.filter
settings.language
```

### 2. Translation Consistency
When adding translations, ensure:
- All 3 languages have the same key
- Translations are semantically similar (not just word-for-word)
- Special characters and formatting are consistent

### 3. Regular Audits
Periodically run:
```
@i18n-server get_translation_stats language:"all"
```

To ensure you have 100% coverage across all languages.

### 4. Before Major Releases
Run:
```
@i18n-server get_missing_translations language:"all"
```

To catch any incomplete translations.

---

## 🔄 Workflow Example: Adding New Feature

### Step 1: Create Feature Code
Add your new feature component with placeholder translations:
```tsx
const title = t('features.newWidget');
```

### Step 2: Add Translation
```
@i18n-server add_translation 
  key:"features.newWidget" 
  en:"New Widget" 
  de:"Neues Widget" 
  es:"Nuevo Widget"
```

### Step 3: Verify Coverage
```
@i18n-server get_translation_stats language:"all"
```

### Step 4: Test in App
- Hard refresh browser (Ctrl+F5)
- Toggle language in app to verify all 3 languages show correctly

### Step 5: Commit
```bash
git add src/i18n/locales/
git commit -m "Add translations for new widget feature"
```

---

## 📞 Support

For technical details, see:
- **Server Implementation:** `mcpServer/README.md`
- **i18n System:** `SPEC.md`
- **Integration Details:** `MCP-INTEGRATION.md`

For debugging:
```powershell
# View recent server output
tail -f react-template/mcpServer/build/index.js

# Reinstall dependencies
cd react-template/mcpServer
npm ci
npx tsc
```

---

**Version:** 1.0.0  
**Created:** January 6, 2026  
**Status:** ✅ Ready to Use  
**Location:** `react-template/mcpServer/`

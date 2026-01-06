# MCP i18n Server - Quick Start

## 🎯 The 2-Minute Setup

### Step 1: Add Configuration
1. Press `Ctrl+Shift+P` in VS Code
2. Search for "Preferences: Open User Settings (JSON)"
3. Add this section:

```json
{
  "modelcontextprotocol": {
    "servers": {
      "i18n-server": {
        "type": "stdio",
        "command": "node",
        "args": ["C:\\Users\\D033694\\OneDrive - SAP SE\\2-priv\\react-template\\mcpServer\\build\\index.js"]
      }
    }
  }
}
```

### Step 2: Restart VS Code
- Close VS Code completely
- Reopen it

### Step 3: Verify It Works
- Press `Ctrl+Shift+P`
- Search for "MCP Inspector"
- You should see `i18n-server` with 7 tools listed ✓

---

## 🚀 Using It

### In Copilot Chat (Easiest)
Press `Cmd+Shift+L` to open Copilot Chat, then:

```
@i18n-server add_translation 
  key:"nav.newPage" 
  en:"New Page" 
  de:"Neue Seite" 
  es:"Página Nueva"
```

---

## 📚 Full Documentation

- **USAGE-GUIDE.md** - Complete guide with all 7 tools explained
- **README.md** - Technical implementation details
- **MCP-INTEGRATION.md** - Detailed setup instructions

---

## 🛠️ Troubleshooting

**Server not showing up?**
1. Verify path: `C:\Users\D033694\OneDrive - SAP SE\2-priv\react-template\mcpServer\build\index.js` exists
2. Check Node.js: Run `node --version` in terminal
3. Restart VS Code completely (not just reload)

**Changes not saving?**
1. Check file permissions in `react-template/src/i18n/locales/`
2. Stop the React dev server (`npm run dev`) if running
3. Verify the JSON files are not locked

---

## 📖 Common Commands

```
# Add translations for all languages at once
@i18n-server add_translation key:"..." en:"..." de:"..." es:"..."

# Check translation completeness
@i18n-server get_translation_stats language:"all"

# Find missing translations
@i18n-server get_missing_translations language:"de"

# Search for translations containing a word
@i18n-server search_translations query:"button"

# List all translation keys
@i18n-server list_all_keys

# Get a single translation
@i18n-server get_translation key:"nav.home" language:"en"

# Export all translations
@i18n-server export_translations
```

---

**Status:** ✅ Ready to use  
**Location:** `react-template/mcpServer/`  
**Tools Available:** 7

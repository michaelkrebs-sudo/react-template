# MCP i18n Server Integration Guide

**Date:** January 6, 2026  
**Status:** Ready for Integration

---

## Quick Start

The MCP i18n Server has been successfully created and built. This guide walks you through integrating it with your VS Code environment.

---

## Installation Status

✅ **Completed:**
- MCP server created at: `mcp-i18n-server/`
- Dependencies installed: 93 packages
- TypeScript compiled to JavaScript: `build/index.js` (7.9 KB)
- 7 translation management tools implemented

---

## Integration Steps

### Step 1: Verify the Build

Confirm the MCP server compiled successfully:

```bash
cd mcp-i18n-server
ls -la build/
```

You should see:
- `build/index.js` (7.9 KB) - Main server file
- `build/index.d.ts` - TypeScript declarations

### Step 2: Configure VS Code

Add MCP server configuration to your VS Code settings.

**Option A: User Settings (Global)**

Edit: `%APPDATA%\Code\User\settings.json`

```json
{
  "modelcontextprotocol": {
    "servers": {
      "i18n-server": {
        "type": "stdio",
        "command": "node",
        "args": ["C:\\Users\\D033694\\OneDrive - SAP SE\\2-priv\\mcp-i18n-server\\build\\index.js"]
      }
    }
  }
}
```

**Option B: Workspace Settings (Project-Specific)**

Create or edit: `.vscode/settings.json` in your project

```json
{
  "modelcontextprotocol": {
    "servers": {
      "i18n-server": {
        "type": "stdio",
        "command": "node",
        "args": ["${workspaceFolder}/../mcp-i18n-server/build/index.js"]
      }
    }
  }
}
```

### Step 3: Test the Connection

Use the MCP Inspector to verify the server is running:

1. Open VS Code Command Palette: `Ctrl+Shift+P`
2. Search for "MCP Inspector"
3. Select "Open MCP Inspector"
4. Look for "i18n-server" in the list
5. Click to test connection

### Step 4: Verify Tools

In MCP Inspector, you should see 7 tools listed:

- ✓ get_translation
- ✓ add_translation
- ✓ get_translation_stats
- ✓ list_all_keys
- ✓ get_missing_translations
- ✓ search_translations
- ✓ export_translations

---

## File Locations

```
Project Root:
├── react-template/                    # Main React/Next.js app
│   ├── src/
│   │   ├── i18n/
│   │   │   ├── locales/
│   │   │   │   ├── en.json           # MCP reads/writes these
│   │   │   │   ├── de.json
│   │   │   │   └── es.json
│   │   │   ├── i18n.ts
│   │   │   └── useLanguage.ts
│   │   └── components/
│   ├── src/app/
│   ├── package.json
│   ├── MCP-INTEGRATION.md             # This file
│   └── .vscode/
│       └── settings.json              # MCP configuration
│
└── mcp-i18n-server/                   # MCP server (sibling directory)
    ├── src/
    │   └── index.ts                  # Server implementation
    ├── build/
    │   ├── index.js                  # Compiled server (ready to run)
    │   └── index.d.ts
    ├── package.json
    ├── tsconfig.json
    ├── README.md                      # Full MCP documentation
    └── node_modules/
        ├── @modelcontextprotocol/sdk/
        └── zod/
```

---

## Usage in VS Code

### Using with GitHub Copilot Chat

Once integrated, use the i18n server directly in Copilot Chat:

```
@i18n-server Get the German translation for "hero.title"
```

**Response:** Will return the current German translation

### Adding a New Translation

```
@i18n-server Add a translation for "nav.about"
en: "About Us"
de: "Über uns"
es: "Acerca de"
```

**Response:** Will add the translation to all 3 language files

### Checking Translation Coverage

```
@i18n-server Check translation statistics for all languages
```

**Response:** Shows coverage percentage for each language

---

## Tool Reference

### 1. get_translation

**Purpose:** Retrieve a single translation value

```
Tool: get_translation
Parameters:
  - key: "hero.title"
  - language: "de"

Returns:
  - key: "hero.title"
  - language: "de"
  - value: "Willkommen bei Nexachron"
```

### 2. add_translation

**Purpose:** Add or update translations across all languages

```
Tool: add_translation
Parameters:
  - key: "footer.year"
  - en: "2026"
  - de: "2026"
  - es: "2026"

Returns:
  ✓ Added translation for key "footer.year" in all languages
```

### 3. get_translation_stats

**Purpose:** View translation coverage

```
Tool: get_translation_stats
Parameters:
  - language: "all"

Returns:
  Translation Coverage:
  EN: 50/50 (100%)
  DE: 50/50 (100%)
  ES: 50/50 (100%)
```

### 4. list_all_keys

**Purpose:** List all translation keys

```
Tool: list_all_keys
Parameters:
  - filter: "hero"

Returns:
  Found 4 translation keys:
  - hero.cta1
  - hero.cta2
  - hero.subtitle
  - hero.title
```

### 5. get_missing_translations

**Purpose:** Find untranslated keys

```
Tool: get_missing_translations
Parameters:
  - language: "de"

Returns:
  Missing translations for de (0):
  No missing translations!
```

### 6. search_translations

**Purpose:** Search for translations by content

```
Tool: search_translations
Parameters:
  - text: "Nexachron"
  - language: "en"

Returns:
  Search results for "Nexachron" (5 found):
  [en] header.logo: Nexachron
  [en] hero.title: Welcome to Nexachron
  ...
```

### 7. export_translations

**Purpose:** Export all translations as JSON

```
Tool: export_translations
Parameters:
  - language: "de"
  - pretty: true

Returns: Formatted JSON of all German translations
```

---

## Troubleshooting

### Server Not Found

**Problem:** MCP Inspector shows "i18n-server not connected"

**Solution:**
1. Verify the path in settings.json is correct
2. Check that `build/index.js` exists
3. Run `npx tsc` in mcp-i18n-server directory
4. Restart VS Code

### Tool Execution Fails

**Problem:** Running a tool returns an error

**Solution:**
1. Verify translation files exist at: `react-template/src/i18n/locales/`
2. Check file permissions
3. Ensure JSON files are valid (use JSON validator)
4. Check MCP Inspector logs for detailed errors

### Path Issues

**Problem:** "Cannot find module" errors

**Solution:**
- Use absolute paths in settings.json for most compatibility
- On Windows, use double backslashes: `C:\\Path\\To\\File`
- Alternatively, use `${workspaceFolder}` variable for relative paths

---

## Advanced Configuration

### Custom Server Path

If you move the MCP server to a different location:

```json
{
  "modelcontextprotocol": {
    "servers": {
      "i18n-server": {
        "type": "stdio",
        "command": "node",
        "args": ["/absolute/path/to/build/index.js"]
      }
    }
  }
}
```

### Environment Variables

To pass environment variables to the server:

```json
{
  "modelcontextprotocol": {
    "servers": {
      "i18n-server": {
        "type": "stdio",
        "command": "node",
        "args": ["./build/index.js"],
        "env": {
          "DEBUG": "true"
        }
      }
    }
  }
}
```

---

## Next Steps

### 1. Restart VS Code

After configuring settings, restart VS Code to load the MCP server.

### 2. Test with MCP Inspector

Open MCP Inspector and verify all 7 tools are available.

### 3. Try in Copilot Chat

Ask Copilot to interact with the i18n server to verify integration.

### 4. Monitor the React App

Verify translations are being read/written correctly:
- Add a new translation via MCP
- Check that it appears in the React app
- Verify all 3 language files are updated

### 5. Documentation

- Read [mcp-i18n-server/README.md](../mcp-i18n-server/README.md) for full tool documentation
- Refer to [SPEC.md](./SPEC.md) for i18n system architecture
- Check [GIT.md](./GIT.md) for version control information

---

## Project Structure Reference

### React Template (Main Project)

```
src/
├── app/
│   ├── layout.tsx           # Root layout with LanguageProvider
│   └── page.tsx             # Home page with translations
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── LanguageSelector.tsx # Language dropdown
└── i18n/
    ├── i18n.ts              # Core translation logic
    ├── useLanguage.ts       # React context and hook
    └── locales/
        ├── en.json          # English translations (50+ keys)
        ├── de.json          # German translations
        └── es.json          # Spanish translations
```

### MCP Server (Translation Management)

```
mcp-i18n-server/
├── src/
│   └── index.ts             # Server with 7 tools
├── build/
│   ├── index.js             # Compiled server
│   └── index.d.ts           # Type definitions
├── package.json
└── tsconfig.json
```

---

## Security Notes

⚠️ **Important:**

- The MCP server has **direct file system access** to translation files
- Only connect to trusted MCP servers
- Keep the server path private in shared environments
- Do not expose the server over network without authentication
- Consider using file permissions to limit access

---

## Version Information

| Component | Version | Date |
|-----------|---------|------|
| MCP Server | 1.0.0 | 2026-01-06 |
| SDK | @modelcontextprotocol/sdk | Latest |
| TypeScript Target | Node16 + ES2022 | - |
| Tools Available | 7 | 2026-01-06 |

---

## Support

For issues or questions:

1. Check [mcp-i18n-server/README.md](../mcp-i18n-server/README.md) for detailed tool documentation
2. Review [SPEC.md](./SPEC.md) for i18n architecture
3. Consult [GIT.md](./GIT.md) for version history
4. Check MCP documentation: https://modelcontextprotocol.io

---

**Status:** ✅ Ready for Integration  
**Last Updated:** 2026-01-06  
**Maintainer:** Development Team

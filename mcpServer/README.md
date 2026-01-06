# MCP i18n Server

**Version:** 1.0.0  
**Date:** January 6, 2026  
**Description:** Model Context Protocol server for managing internationalization (i18n) translations

---

## Overview

The MCP i18n Server is a specialized tool for managing translations and localization operations in the Nexachron React template. It provides a standardized interface for reading, writing, and analyzing translation files through the Model Context Protocol.

### Key Features

✅ **Translation Management**
- Add and update translations across all languages
- Get specific translation values by key
- Export translations in JSON format

✅ **Translation Analysis**
- View translation coverage statistics
- Find missing translations for specific languages
- Search translations by content

✅ **Language Support**
- English (en)
- German (de)
- Spanish (es)

---

## Installation & Setup

### 1. Install Dependencies

```bash
cd c:\Users\D033694\OneDrive - SAP SE\2-priv\mcp-i18n-server
npm install
```

### 2. Build the Server

```bash
npm run build
```

### 3. Configure in VS Code

Add the following to your VS Code `settings.json` or `.vscode/mcp.json`:

```json
{
  "mcpServers": {
    "i18n-server": {
      "type": "stdio",
      "command": "node",
      "args": ["c:\\Users\\D033694\\OneDrive - SAP SE\\2-priv\\mcp-i18n-server\\build\\index.js"]
    }
  }
}
```

### 4. Run the Server

```bash
npm run dev
# or
npm start
```

---

## Available Tools

### 1. `get_translation`

Retrieve a translation value for a specific key and language.

**Parameters:**
- `key` (string): Translation key (e.g., "hero.title")
- `language` (enum): Language code - 'en' | 'de' | 'es'

**Example:**
```
get_translation(key: "hero.title", language: "de")
```

**Output:**
```
Key: hero.title
Language: de
Value: Willkommen bei Nexachron
```

---

### 2. `add_translation`

Add or update a translation key across all languages simultaneously.

**Parameters:**
- `key` (string): Translation key (e.g., "new.feature")
- `en` (string): English translation
- `de` (string): German translation
- `es` (string): Spanish translation

**Example:**
```
add_translation(
  key: "footer.copyright",
  en: "© 2026 Nexachron. All rights reserved.",
  de: "© 2026 Nexachron. Alle Rechte vorbehalten.",
  es: "© 2026 Nexachron. Todos los derechos reservados."
)
```

**Output:**
```
✓ Added translation for key "footer.copyright" in all languages
```

---

### 3. `get_translation_stats`

Get translation coverage statistics for all languages or a specific language.

**Parameters:**
- `language` (enum, optional): Language code or "all" (default: "all")

**Example:**
```
get_translation_stats(language: "all")
```

**Output:**
```
Translation Coverage:
EN: 50/50 (100%)
DE: 50/50 (100%)
ES: 50/50 (100%)
```

---

### 4. `list_all_keys`

List all translation keys, with optional filtering by prefix.

**Parameters:**
- `filter` (string, optional): Filter keys by prefix (e.g., "hero")

**Example:**
```
list_all_keys(filter: "hero")
```

**Output:**
```
Found 3 translation keys:
hero.cta1
hero.cta2
hero.subtitle
hero.title
```

---

### 5. `get_missing_translations`

Find missing translations for a specific language.

**Parameters:**
- `language` (enum): Language code - 'en' | 'de' | 'es'

**Example:**
```
get_missing_translations(language: "de")
```

**Output:**
```
Missing translations for de (0):
No missing translations!
```

---

### 6. `search_translations`

Search for translations containing specific text.

**Parameters:**
- `text` (string): Text to search for
- `language` (enum, optional): Language to search in (default: all)

**Example:**
```
search_translations(text: "Nexachron", language: "en")
```

**Output:**
```
Search results for "Nexachron" (5 found):
[en] header.logo: Nexachron
[en] hero.title: Welcome to Nexachron
[en] cta.subtitle: Join thousands of companies that trust Nexachron...
```

---

### 7. `export_translations`

Export all translations for a language as JSON.

**Parameters:**
- `language` (enum): Language code - 'en' | 'de' | 'es'
- `pretty` (boolean, optional): Format JSON prettily (default: true)

**Example:**
```
export_translations(language: "en", pretty: true)
```

**Output:**
```json
{
  "header.logo": "Nexachron",
  "header.features": "Features",
  "hero.title": "Welcome to Nexachron",
  ...
}
```

---

## Architecture

### File Structure

```
mcp-i18n-server/
├── src/
│   └── index.ts          # Main server implementation
├── build/
│   └── index.js          # Compiled JavaScript
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript configuration
├── README.md             # This file
└── MCP.md               # MCP integration guide
```

### Project Integration

The MCP server reads/writes translations from:
```
c:\Users\D033694\OneDrive - SAP SE\2-priv\react-template\src\i18n\locales\
├── en.json
├── de.json
└── es.json
```

### Technology Stack

- **SDK:** @modelcontextprotocol/sdk
- **Transport:** Stdio (standard input/output)
- **Language:** TypeScript
- **Validation:** Zod schemas

---

## Usage Examples

### Example 1: Add a New Translation

```
Tool: add_translation
Parameters:
  key: "promotion.banner"
  en: "Special offer: 50% off this week!"
  de: "Spezialangebot: Diese Woche 50% Rabatt!"
  es: "Oferta especial: ¡50% de descuento esta semana!"

Result:
✓ Added translation for key "promotion.banner" in all languages
```

### Example 2: Check Translation Coverage

```
Tool: get_translation_stats
Parameters:
  language: "all"

Result:
Translation Coverage:
EN: 50/50 (100%)
DE: 50/50 (100%)
ES: 50/50 (100%)
```

### Example 3: Find Missing Translations

```
Tool: get_missing_translations
Parameters:
  language: "de"

Result:
Missing translations for de (0):
No missing translations!
```

---

## Best Practices

### When Adding Translations

1. **Use Consistent Naming:** Follow the existing key naming convention
   - Format: `category.subcategory.specific`
   - Example: `footer.social.twitter`

2. **Add to All Languages:** Always use `add_translation` to add keys to all languages at once

3. **Keep Keys Organized:** Group related translations:
   - `header.*` - Header navigation
   - `hero.*` - Hero section
   - `features.*` - Features section
   - `footer.*` - Footer content

### When Searching Translations

1. Use the search tool to find dependencies before renaming keys
2. Verify the term appears in expected languages
3. Search by prefix to find related keys

### Maintenance

1. Regularly check translation coverage with `get_translation_stats`
2. Monitor for missing translations using `get_missing_translations`
3. Keep translations in sync across languages
4. Document translation decisions in commits

---

## Troubleshooting

### Server Won't Start

**Error:** `Cannot find module '@modelcontextprotocol/sdk'`

**Solution:**
```bash
npm install
npm run build
```

### File Not Found Errors

**Error:** `ENOENT: no such file or directory, open '...locales/en.json'`

**Solution:** Ensure the React template path is correct in `src/index.ts`

### Permission Denied

**Error:** `EACCES: permission denied`

**Solution:** Run with appropriate permissions or check file ownership

---

## Integration with VS Code

Once configured, the MCP server tools will be available in:

1. **VS Code Copilot Chat:** Use `@i18n-server` to access i18n tools
2. **Code Actions:** Tools appear in code completion
3. **AI Extensions:** Compatible with any MCP-aware extension

### Example in Chat

```
@i18n-server add_translation
Add a translation for "nav.about" 
en: "About Us"
de: "Über uns"
es: "Acerca de Nosotros"
```

---

## Development

### Build the Project

```bash
npm run build
```

### Run in Development Mode

```bash
npm run dev
```

### TypeScript Compilation

```bash
tsc
```

---

## Security Considerations

⚠️ **Important Notes:**

- The server has direct file system access to translation files
- Only expose to trusted clients
- Consider authentication for remote deployments
- Validate all input before processing
- Keep the server path out of version control

---

## Future Enhancements

### Planned Features

- [ ] Translation validation (length, placeholders)
- [ ] Batch operations (import/export)
- [ ] Translation analytics dashboard
- [ ] Language addition without code changes
- [ ] Translation memory integration
- [ ] Automatic translation suggestions
- [ ] Context-aware translation help

### Contributing

To add new tools or features:

1. Add tool registration in `src/index.ts`
2. Define Zod schema for validation
3. Implement handler function
4. Test with MCP Inspector
5. Document in this file

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-01-06 | Initial release with 7 tools |

---

## Support & Resources

- **MCP Documentation:** https://modelcontextprotocol.io
- **Repository:** Nexachron i18n Server
- **Issues:** Report in project documentation
- **Updates:** Check CHANGELOG.md

---

**Created:** 2026-01-06  
**Status:** Production Ready  
**Maintenance:** Active

/**
 * ============================================================================
 * PROJECT INSTRUCTIONS: Nexachron - Multilingual One-Page Application
 * ============================================================================
 * 
 * NAME: Nexachron Landing & Authentication Portal
 * VERSION: 1.0.0
 * DESCRIPTION: Modern multilingual React/Next.js application with automatic
 *              language detection, responsive header with login modal, and
 *              language selection. Single-page application (SPA) with modern
 *              UI/UX using Tailwind CSS.
 * 
 * PROJECT STRUCTURE:
 * ├── src/
 * │   ├── app/
 * │   │   ├── page.tsx              # Main landing page
 * │   │   ├── layout.tsx            # Root layout with providers
 * │   │   └── globals.css           # Global styles
 * │   ├── components/
 * │   │   ├── Header.tsx            # Navigation header with login & language selector
 * │   │   ├── Hero.tsx              # Hero section
 * │   │   ├── Features.tsx          # Features showcase
 * │   │   ├── CTA.tsx               # Call-to-action section
 * │   │   ├── Footer.tsx            # Footer component
 * │   │   ├── LanguageSelector.tsx  # Language picker dropdown
 * │   │   └── LoginModal.tsx        # Login modal dialog
 * │   ├── i18n/
 * │   │   ├── i18n.ts               # i18n configuration
 * │   │   ├── locales/
 * │   │   │   ├── en.json           # English translations
 * │   │   │   ├── de.json           # German translations
 * │   │   │   └── es.json           # Spanish translations
 * │   │   └── useLanguage.ts        # Custom hook for language handling
 * │   ├── hooks/
 * │   │   ├── useBrowserLanguage.ts # Auto-detect browser language
 * │   │   └── useLocalStorage.ts    # Persist language preference
 * │   └── types/
 * │       └── index.ts              # TypeScript type definitions
 * ├── next.config.ts
 * ├── tailwind.config.ts
 * ├── tsconfig.json
 * └── package.json
 * 
 * ============================================================================
 * KEY REQUIREMENTS
 * ============================================================================
 * 
 * 1. MULTILINGUAL SUPPORT
 *    - Support for English (en), German (de), Spanish (es)
 *    - Automatic browser language detection
 *    - Manual language selection via dropdown
 *    - Persistent language preference (localStorage)
 *    - Fallback to English if unsupported language detected
 * 
 * 2. HEADER COMPONENT
 *    - Logo/Brand name
 *    - Navigation menu (Features, Pricing, About, Contact)
 *    - Language selector dropdown
 *    - Login button (opens modal)
 *    - Responsive design (hamburger menu on mobile)
 * 
 * 3. LOGIN MODAL
 *    - Email and password fields
 *    - "Remember me" checkbox
 *    - Sign up link
 *    - Password recovery link
 *    - Close button (X)
 * 
 * 4. MAIN CONTENT SECTIONS
 *    - Hero section with CTA buttons
 *    - Features showcase (min 3 features)
 *    - Pricing table or plans (optional)
 *    - Call-to-action section
 *    - Footer with links
 * 
 * 5. TECHNICAL REQUIREMENTS
 *    - Next.js 16+ with TypeScript
 *    - Tailwind CSS for styling
 *    - React Context API for language state management
 *    - Responsive design (mobile-first approach)
 *    - Accessibility compliance (WCAG 2.1 AA)
 *    - ESLint for code quality
 * 
 * 6. FILE HEADERS
 *    Every file MUST include a header comment with:
 *    - File name and location
 *    - Description of purpose
 *    - Main function/responsibilities
 *    - Dependencies (external packages, internal imports)
 *    - Last modified date
 *    - Author (if applicable)
 * 
 * ============================================================================
 * FILE HEADER TEMPLATE
 * ============================================================================
 * 
 * /**
 *  * FILE: src/components/Header.tsx
 *  * DESCRIPTION: Navigation header with logo, menu, language selector, and login button
 *  * FUNCTION: Renders responsive header with auto-hide on scroll
 *  * USED IN: app/page.tsx (main layout)
 *  * DEPENDENCIES:
 *  *   - React (useState, useEffect)
 *  *   - next/link for navigation
 *  *   - useLanguage custom hook
 *  *   - LanguageSelector component
 *  *   - LoginModal component
 *  *   - Tailwind CSS classes
 *  * /
 * 
 * ============================================================================
 * LANGUAGE DETECTION FLOW
 * ============================================================================
 * 
 * 1. Check localStorage for saved language preference
 * 2. If no saved preference, detect browser language:
 *    - Read navigator.language (e.g., "de-DE")
 *    - Extract language code (e.g., "de")
 *    - Check if language is supported
 * 3. If not supported, use English as fallback
 * 4. Save preference to localStorage
 * 5. Update app context and UI
 * 
 * SUPPORTED LANGUAGES:
 * - en: English
 * - de: Deutsch (German)
 * - es: Español (Spanish)
 * 
 * ============================================================================
 * COMPONENT BREAKDOWN
 * ============================================================================
 * 
 * HEADER COMPONENT (Header.tsx)
 * - Props: none (uses context)
 * - State: mobileMenuOpen, loginModalOpen, scrolled
 * - Functions: toggleMobileMenu(), toggleLoginModal(), handleScroll()
 * - Imports language from useLanguage hook
 * 
 * LANGUAGE SELECTOR (LanguageSelector.tsx)
 * - Props: currentLanguage, onLanguageChange
 * - Renders dropdown with language flags and names
 * - Updates localStorage and context on change
 * 
 * LOGIN MODAL (LoginModal.tsx)
 * - Props: isOpen, onClose
 * - State: email, password, rememberMe, loading
 * - Implements form validation
 * - Shows error/success messages
 * 
 * LANGUAGE HOOK (useLanguage.ts)
 * - Returns: currentLanguage, changeLanguage(), t() function
 * - t() function: takes key string, returns translated text
 * - Usage: const { t, currentLanguage } = useLanguage()
 * 
 * ============================================================================
 * INTERNATIONALIZATION (i18n) APPROACH
 * ============================================================================
 * 
 * Structure: Flat JSON files with dot notation keys
 * Example en.json:
 * {
 *   "header.title": "Nexachron",
 *   "header.features": "Features",
 *   "header.login": "Sign In",
 *   "hero.title": "Welcome to Nexachron",
 *   "hero.subtitle": "Your secure authentication platform",
 *   "hero.cta": "Get Started"
 * }
 * 
 * Usage in components:
 * const { t } = useLanguage()
 * <h1>{t('hero.title')}</h1>
 * 
 * ============================================================================
 * STYLING APPROACH
 * ============================================================================
 * 
 * - Use Tailwind CSS utility classes
 * - Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
 * - Color scheme: Slate (primary), Blue (accent), White (background)
 * - Dark mode: Optional, configure in tailwind.config.ts
 * - Responsive: Mobile-first design principle
 * 
 * Key Tailwind classes to use:
 * - Spacing: px-, py-, mb-, mt-, gap-
 * - Layout: flex, grid, items-center, justify-center
 * - Text: text-lg, font-semibold, text-slate-900
 * - Effects: hover:, transition, shadow-lg
 * 
 * ============================================================================
 * STATE MANAGEMENT
 * ============================================================================
 * 
 * Use React Context API:
 * - LanguageContext: Current language + changeLanguage function
 * - Provider: Wrap root layout with LanguageProvider
 * - Hook: useLanguage() for accessing context in components
 * 
 * Alternative: Use next-intl library (more advanced)
 * 
 * ============================================================================
 * DEVELOPMENT WORKFLOW
 * ============================================================================
 * 
 * 1. Initialize project:
 *    npx create-next-app@latest . --ts --tailwind --app --src-dir --eslint
 * 
 * 2. Install additional dependencies:
 *    npm install (next-intl is optional)
 * 
 * 3. Create folder structure (see PROJECT STRUCTURE above)
 * 
 * 4. Create context provider for language management
 * 
 * 5. Create i18n configuration and translation files
 * 
 * 6. Build components with file headers
 * 
 * 7. Test language detection and switching
 * 
 * 8. Test responsive design on mobile/tablet
 * 
 * 9. Run ESLint: npm run lint
 * 
 * 10. Build for production: npm run build
 * 
 * ============================================================================
 * TESTING CHECKLIST
 * ============================================================================
 * 
 * LANGUAGE DETECTION:
 * ☐ Browser language detected correctly (check browser language settings)
 * ☐ Unsupported language falls back to English
 * ☐ Language preference persists on page reload
 * ☐ Manual language change works
 * 
 * HEADER:
 * ☐ Header renders correctly on desktop
 * ☐ Header responsive on mobile (hamburger menu)
 * ☐ All navigation links are clickable
 * ☐ Language selector shows all languages
 * ☐ Login button opens modal
 * 
 * LOGIN MODAL:
 * ☐ Modal opens/closes correctly
 * ☐ Form validation works
 * ☐ Can dismiss modal (click X, click outside)
 * ☐ Fields reset after close
 * 
 * TRANSLATIONS:
 * ☐ All text translates correctly
 * ☐ No missing translation keys
 * ☐ Special characters display properly
 * ☐ Long translations don't break layout
 * 
 * ACCESSIBILITY:
 * ☐ Keyboard navigation works
 * ☐ Tab order is logical
 * ☐ Color contrast meets WCAG AA
 * ☐ Images have alt text
 * ☐ Form labels are associated with inputs
 * 
 * ============================================================================
 * DEPLOYMENT
 * ============================================================================
 * 
 * Build: npm run build
 * Test build locally: npm run dev (with NODE_ENV=production)
 * Deploy to Vercel: vercel
 * Deploy to other hosting: npm run build && npm start
 * 
 * Environment variables: None required for basic setup
 * 
 * ============================================================================
 * FUTURE ENHANCEMENTS
 * ============================================================================
 * 
 * - Authentication integration (Firebase, Auth0)
 * - More languages (French, Italian, Portuguese)
 * - Dark mode toggle
 * - SEO optimization
 * - Analytics integration
 * - Form submission handling
 * - Email verification
 * - Password reset flow
 * - User dashboard
 * - Admin panel
 * 
 * ============================================================================
 */

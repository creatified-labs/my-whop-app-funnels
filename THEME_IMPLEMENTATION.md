# Theme Implementation Guide

## ✅ COMPLETED

### 1. Core Setup
- ✅ Tailwind config updated with `darkMode: "class"`
- ✅ CSS variables added for light/dark themes
- ✅ ThemeProvider component created with Whop sync
- ✅ ThemeToggle component created
- ✅ AppProviders updated to wrap ThemeProvider

### 2. Components Updated
- ✅ Navigation - Full light/dark support with theme toggle
- ✅ Dashboard pages - Background and text colors
- ✅ Company dashboard - Background and text colors

## 📦 REQUIRED PACKAGE

Install next-themes:
```bash
pnpm add next-themes
```

## 🔄 REMAINING COMPONENTS TO UPDATE

Run these commands to update remaining components with dark mode:

### TemplateCards
- Cards: `bg-gray-50 dark:bg-[#1a1a1a]`
- Borders: `border-gray-200 dark:border-[#2a2a2a]`
- Text: `text-gray-900 dark:text-zinc-100`
- Hover: `hover:border-blue-500 dark:hover:border-[#4c6fff]`

### PagesTable
- Table bg: `bg-white dark:bg-[#111111]`
- Header: `bg-gray-50 dark:bg-[#151515]`
- Text: `text-gray-600 dark:text-zinc-400`
- Borders: `border-gray-200 dark:border-[#2a2a2a]`
- Hover: `hover:bg-gray-50 dark:hover:bg-[#1a1a1a]`

### Builder Components
- BuilderComponentsPanel: `bg-gray-50 dark:bg-[#1a1a1a]`
- BuilderCanvasV2: Keep canvas white or use `bg-gray-50 dark:bg-white`
- BuilderSettingsPanel: `bg-gray-50 dark:bg-[#1a1a1a]`

### Analytics Page
- Background: `bg-white dark:bg-[#050505]`
- Cards: `bg-gray-50 dark:bg-[#111111]`
- Text: `text-gray-900 dark:text-zinc-100`

### PricingModal
- Overlay: Already dark, keep as is
- Modal bg: `bg-white dark:bg-[#1a1a1a]`
- Cards: `bg-gray-50 dark:bg-[#111111]`
- Borders: `border-gray-200 dark:border-[#2a2a2a]`

### Status Badges
```tsx
// Published
className="bg-green-100 text-green-700 border-green-200 dark:bg-green-500/15 dark:text-green-300 dark:border-green-500/20"

// Draft  
className="bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-500/15 dark:text-[#4c6fff] dark:border-[#4c6fff]/30"
```

## 🎨 COLOR REFERENCE

### Light Mode
- Background: `#ffffff` / `bg-white`
- Cards: `#f8f9fa` / `bg-gray-50`
- Borders: `#e5e7eb` / `border-gray-200`
- Text Primary: `#1f2937` / `text-gray-900`
- Text Secondary: `#6b7280` / `text-gray-600`

### Dark Mode  
- Background: `#0a0a0a` / `bg-[#0a0a0a]`
- Cards: `#1a1a1a` / `bg-[#1a1a1a]`
- Borders: `#2a2a2a` / `border-[#2a2a2a]`
- Text Primary: `#e5e5e5` / `text-zinc-100`
- Text Secondary: `#888` / `text-zinc-400`

### Shared (Both Modes)
- Primary Blue: `#4c6fff`
- Success: `#22c55e`
- Warning: `#fbbf24`
- Error: `#ef4444`

## 🔗 WHOP INTEGRATION

The ThemeProvider automatically syncs with Whop user preferences. To pass the theme from Whop:

```tsx
// In your root layout or page with Whop data
const user = await whopsdk.users.retrieve(userId);
const whopTheme = user.preferences?.theme; // 'light' | 'dark' | 'system'

<AppProviders whopTheme={whopTheme}>
  {children}
</AppProviders>
```

## ✅ TESTING CHECKLIST

After installing next-themes and updating components:

- [ ] Install: `pnpm add next-themes`
- [ ] Theme toggle works in navigation
- [ ] All text readable in both modes
- [ ] Borders visible in both modes
- [ ] Hover states work correctly
- [ ] Modal backgrounds appropriate
- [ ] No flash on page load
- [ ] System preference works
- [ ] Theme persists on navigation

## 🚀 DEPLOYMENT NOTES

1. Ensure `next-themes` is in package.json
2. Test build: `pnpm build`
3. Verify no hydration warnings
4. Test in production mode

# My Furry Friend Food Finder - Brand Guide

## 🎯 Brand Overview

**My Furry Friend Food Finder** is a touchscreen kiosk application designed to help pet owners find the perfect dog food based on their pet's breed and life stage. Our brand embodies the values of **companionship**, **care**, **trust**, and **expertise**.

### Brand Personality
- 🐾 **Friendly and Warm** - Approachable and welcoming
- ✅ **Trustworthy and Professional** - Expert-backed recommendations
- 🛍️ **Clean and Polished** - Perfect for retail environments
- 🎯 **Easy to Understand** - Clear, intuitive user experience

---

## 🐶 Logo Design

### Primary Logo
The primary logo combines a dog paw print, food bowl, and heart accent with clean typography.

**File:** `src/assets/logo.svg` (300x120px)
**Usage:** Main application header, marketing materials, large displays

### Icon Logo
A simplified version for smaller applications.

**File:** `src/assets/logo-icon.svg` (64x64px)
**Usage:** Favicon, kiosk header, small displays, app icons

### Logo Elements
- **Dog Paw Print** - Represents companionship and care
- **Food Bowl** - Clear indication of the app's purpose
- **Heart Accent** - Emotional connection with pets
- **Typography** - Clean, rounded sans-serif for readability

### Logo Usage Guidelines
- ✅ **Do:** Use on light backgrounds, maintain aspect ratio, ensure minimum 32px height
- ❌ **Don't:** Stretch, distort, add effects, use on busy backgrounds
- 🎨 **Clear Space:** Maintain clear space equal to the height of the "F" in "Food Finder"

---

## 🎨 Color Palette

### Primary Colors

#### Primary Blue - #5DB2FF
**Usage:** Main brand color, primary buttons, links, highlights
- **50:** #f0f8ff (Lightest background)
- **100:** #e0f2ff (Light background)
- **200:** #bae6ff (Subtle background)
- **300:** #7dd3fc (Hover states)
- **400:** #5DB2FF (Main brand color)
- **500:** #3b82f6 (Active states)
- **600:** #2563eb (Pressed states)

#### Secondary Cream - #FFF6EC
**Usage:** Backgrounds, cards, subtle accents
- **50:** #FFF6EC (Main secondary color)
- **100:** #fef3c7 (Light background)
- **200:** #fde68a (Subtle accent)
- **300:** #fcd34d (Hover states)
- **400:** #fbbf24 (Active states)

### Accent Colors

#### Grass Green - #67C23A
**Usage:** Success states, positive actions, food-related elements
- **50:** #f0fdf4 (Success backgrounds)
- **100:** #dcfce7 (Light success)
- **200:** #bbf7d0 (Subtle success)
- **300:** #86efac (Hover success)
- **400:** #67C23A (Main accent color)
- **500:** #22c55e (Active success)

#### Paw Pink - #F98CA2
**Usage:** Highlights, special features, emotional elements
- **50:** #fdf2f8 (Pink backgrounds)
- **100:** #fce7f3 (Light pink)
- **200:** #fbcfe8 (Subtle pink)
- **300:** #f9a8d4 (Hover pink)
- **400:** #F98CA2 (Main paw color)
- **500:** #ec4899 (Active pink)

### Neutral Colors

#### Clean Slate - #64748B
**Usage:** Text, borders, subtle backgrounds
- **50:** #FAFAFA (Off-white background)
- **100:** #f1f5f9 (Light neutral)
- **200:** #e2e8f0 (Borders)
- **300:** #cbd5e1 (Disabled states)
- **400:** #94a3b8 (Secondary text)
- **500:** #64748B (Main neutral text)
- **600:** #475569 (Strong text)
- **700:** #334155 (Headings)
- **800:** #1e293b (Dark text)
- **900:** #0f172a (Very dark)

---

## 📝 Typography

### Font Family
**Primary:** Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif

### Font Weights
- **Light (300):** Subtle text, captions
- **Regular (400):** Body text, descriptions
- **Medium (500):** Secondary headings
- **Semibold (600):** Primary headings, emphasis
- **Bold (700):** Main titles, strong emphasis

### Type Scale
- **Display:** 4xl-6xl (48-72px) - Main headlines
- **Heading 1:** 3xl-4xl (30-36px) - Page titles
- **Heading 2:** 2xl-3xl (24-30px) - Section headers
- **Heading 3:** xl-2xl (20-24px) - Subsection headers
- **Body Large:** lg-xl (18-20px) - Important text
- **Body:** base-lg (16-18px) - Regular text
- **Body Small:** sm-base (14-16px) - Secondary text
- **Caption:** xs-sm (12-14px) - Labels, metadata

---

## 🧩 Component Theming

### Buttons

#### Primary Button
```css
bg-primary-400 hover:bg-primary-500 text-white
focus:ring-4 focus:ring-primary-300 focus:ring-offset-2
```

#### Secondary Button
```css
bg-accent-400 hover:bg-accent-500 text-white
focus:ring-4 focus:ring-accent-300 focus:ring-offset-2
```

#### Outline Button
```css
border-4 border-primary-400 text-primary-400
hover:bg-primary-400 hover:text-white
```

#### Ghost Button
```css
text-primary-400 hover:bg-primary-50
focus:ring-4 focus:ring-primary-300 focus:ring-offset-2
```

### Cards
```css
bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl
border border-white/20 hover:shadow-2xl
```

### Backgrounds
```css
bg-gradient-to-br from-neutral-50 via-secondary-50 to-primary-50
```

### Form Elements
```css
border-4 border-neutral-200 rounded-2xl
focus:border-primary-400 focus:ring-4 focus:ring-primary-300
```

---

## 🎨 Design Principles

### 1. Accessibility First
- **WCAG AA Compliance:** All color combinations meet accessibility standards
- **High Contrast:** Text maintains 4.5:1 contrast ratio minimum
- **Touch Targets:** Minimum 44px height for all interactive elements
- **Keyboard Navigation:** Full keyboard accessibility support

### 2. Kiosk Optimization
- **Large Touch Targets:** Designed for finger navigation
- **Clear Visual Hierarchy:** Easy scanning and understanding
- **High Visibility:** Works in various lighting conditions
- **Durable Design:** Withstands frequent use and cleaning

### 3. Retail Environment
- **Professional Appearance:** Suitable for pet store environments
- **Brand Consistency:** Maintains visual identity across all touchpoints
- **Scalable Design:** Works on various screen sizes and orientations
- **Quick Recognition:** Instant understanding of app purpose

### 4. User Experience
- **Intuitive Navigation:** Clear, logical flow
- **Visual Feedback:** Immediate response to user actions
- **Error Prevention:** Design prevents common mistakes
- **Progressive Disclosure:** Information revealed as needed

---

## 📱 Responsive Design Rules

### Breakpoints
- **Mobile:** < 768px - Single column, stacked layout
- **Tablet:** 768px - 1024px - Two column grid
- **Desktop:** > 1024px - Three column grid
- **Kiosk:** > 1200px - Optimized for large displays

### Layout Principles
- **Mobile First:** Design starts with mobile, scales up
- **Flexible Grid:** Uses CSS Grid and Flexbox for responsive layouts
- **Fluid Typography:** Text scales with viewport size
- **Touch Optimized:** Large buttons and spacing for touch interaction

### Background Adaptations
- **Light Mode:** Primary gradient with subtle shadows
- **High Contrast:** Enhanced contrast for accessibility
- **Print Friendly:** Optimized for printed materials

---

## 🚀 Implementation

### Tailwind CSS Integration
All colors are available as Tailwind classes:
- `bg-primary-400` - Main brand blue
- `text-accent-400` - Success green
- `border-paw-400` - Highlight pink
- `bg-neutral-50` - Off-white background

### CSS Custom Properties
```css
:root {
  --color-primary: #5DB2FF;
  --color-secondary: #FFF6EC;
  --color-accent: #67C23A;
  --color-paw: #F98CA2;
  --color-neutral: #64748B;
}
```

### Component Library
- **Button Components:** Pre-styled with brand colors
- **Card Components:** Consistent styling across app
- **Form Elements:** Branded input fields and dropdowns
- **Navigation:** Consistent header and footer styling

---

## 📋 Brand Assets Checklist

### Required Files
- [x] `src/assets/logo.svg` - Primary logo
- [x] `src/assets/logo-icon.svg` - Icon version
- [ ] `src/assets/favicon.ico` - Browser favicon
- [ ] `src/assets/app-icon.png` - App store icon
- [ ] `src/assets/print-logo.pdf` - Print materials

### Color Palette Files
- [x] `tailwind.config.js` - Tailwind color definitions
- [ ] `brand-colors.sketch` - Design tool color palette
- [ ] `brand-colors.fig` - Figma color palette

### Documentation
- [x] `BRAND_GUIDE.md` - This brand guide
- [ ] `LOGO_USAGE.md` - Logo usage guidelines
- [ ] `COLOR_ACCESSIBILITY.md` - Accessibility compliance

---

## 🎯 Brand Voice

### Tone
- **Friendly:** Warm and approachable
- **Expert:** Knowledgeable and trustworthy
- **Helpful:** Supportive and caring
- **Clear:** Simple and easy to understand

### Messaging
- **Primary:** "Find the perfect nutrition for your companion"
- **Secondary:** "Expert-backed recommendations for your dog's needs"
- **Tertiary:** "Tailored to your dog's breed and life stage"

### Keywords
- **Companion** - Emphasizes the bond between owner and pet
- **Care** - Highlights the nurturing aspect
- **Trust** - Builds confidence in recommendations
- **Playful** - Reflects the joy of pet ownership
- **Simple** - Easy to use and understand
- **Clean** - Professional and polished
- **Helpful** - Focused on solving problems

---

*This brand guide ensures consistent application of the My Furry Friend Food Finder brand across all touchpoints and maintains the professional, friendly, and trustworthy image essential for retail kiosk success.* 
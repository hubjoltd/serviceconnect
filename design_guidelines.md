# Professional Services Mobile App Design Guidelines

## Design Approach: Mobile-First Native App Experience
**Rationale:** Professional services mobile app requires trust, ease of use, and instant access to contact methods. We'll create a PWA-style mobile experience with native-feeling interactions, bottom navigation, and thumb-friendly design.

---

## Core Design Elements

### A. Color Palette

**Primary Colors:**
- **Light Mode:** Deep Navy (220 25% 20%) for headings and primary elements
- **Dark Mode:** Soft White (220 10% 95%) for text
- **Background Light:** Clean White (0 0% 100%)
- **Background Dark:** Rich Charcoal (220 15% 12%)

**Accent Colors:**
- **Primary Action:** Professional Blue (215 85% 55%) - for CTAs and active nav items
- **Success/Trust:** Sage Green (150 35% 45%) - for confirmation states
- **WhatsApp:** WhatsApp Green (142 70% 49%) - for WhatsApp button
- **Neutral Grays:** 220 10% 60% (secondary text), 220 5% 85% (borders)

### B. Typography

**Font Family:** System font stack for native feel
```
Primary: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif
```

**Mobile Type Scale:**
- **Hero Heading:** text-4xl md:text-5xl, font-bold (700)
- **Page Titles:** text-2xl md:text-3xl, font-semibold (600)
- **Section Headings:** text-xl md:text-2xl, font-medium (500)
- **Service Titles:** text-lg md:text-xl, font-medium (500)
- **Body Text:** text-base, font-normal (400), leading-relaxed
- **Small Text:** text-sm, font-normal, for pricing/legal details
- **Nav Labels:** text-xs, font-medium, uppercase tracking-wide

**Hierarchy:** Use weight and size variations optimized for mobile readability.

### C. Layout System

**Mobile App Structure:**
- Full-height viewport: `h-screen flex flex-col`
- Content area: `flex-1 overflow-y-auto` with safe-area padding
- Bottom navigation: `fixed bottom-0` with safe-area-inset-bottom
- Container: `max-w-2xl mx-auto px-4 md:px-6`

**Spacing Primitives:** Mobile-optimized spacing
- Small gaps: gap-3 or space-y-3
- Medium spacing: py-6 md:py-8
- Large spacing: py-8 md:py-12
- Section spacing: py-12 md:py-16
- Safe area padding: pb-20 (for bottom nav clearance)

**Grid Strategy:**
- Services Grid: grid-cols-1 sm:grid-cols-2 (max 2 columns on mobile)
- Cards: Full width on mobile with vertical stacking

### D. Mobile Components

**Bottom Navigation:**
- Fixed at bottom with backdrop blur: `bg-background/95 backdrop-blur-sm border-t`
- 4 nav items max: Home, Services, Contact, About
- Icons with labels (icon size: w-6 h-6, text-xs labels)
- Active state: primary color with subtle background
- Touch targets: min-h-16 for comfortable tapping
- Safe area padding: pb-safe for devices with notches

**Hero Section (Home Screen):**
- Height: min-h-[400px] (not full screen)
- Background: Professional image with dark overlay
- Overlay: `bg-gradient-to-b from-black/70 via-black/50 to-black/30`
- Content: Centered white text with CTA buttons
- CTA buttons: Full-width on mobile, stacked vertically

**Service Cards:**
- Full-width cards on mobile: `w-full`
- Card component with subtle shadow
- Icon at top (lucide-react icons, w-12 h-12)
- Service name as heading
- Clear pricing display
- Tap to view details or call/WhatsApp

**Enquiry Form (Contact Screen):**
- Full-screen form experience
- Generous spacing between fields: space-y-6
- Large input fields: min-h-12
- Textarea: min-h-32
- Submit button: Full-width, primary color, min-h-12
- Success state: Checkmark with message
- Quick action buttons: Call & WhatsApp (side by side)

**Contact Action Buttons:**
- Two large buttons side by side on Contact screen
- **Call Button:** Primary color, phone icon, "Call Now"
- **WhatsApp Button:** WhatsApp green, WhatsApp icon, "Chat on WhatsApp"
- Both: min-h-14, rounded-lg, full touch target
- Icon + text layout

**About/Trust Section:**
- Privacy statement prominent: "No data collection"
- Trust elements: credentials, experience
- Simple bullet points
- Business info: hours, location (if applicable)

### E. Mobile-Specific Interactions

**Gestures & Animations:**
- Tap feedback: active-elevate-2 for instant response
- Smooth transitions between screens: fade transitions
- Pull-to-refresh feel (visual feedback)
- Bottom sheet modals for additional info

**Touch Targets:**
- Minimum: 44x44px (iOS guidelines)
- Preferred: 48x48px (Material guidelines)
- All buttons: min-h-12 minimum
- Navigation items: min-h-16
- Form inputs: min-h-12

**Visual Feedback:**
- Instant tap states (no hover on mobile)
- Loading spinners for async actions
- Success animations (checkmark)
- Error states with clear messaging

### F. Screen Structure

**1. Home Screen:**
- Small hero section with business name & tagline
- Quick services overview (3 cards)
- CTA: "View All Services" or "Contact Us"
- Trust indicators (no data collection badge)

**2. Services Screen:**
- Page title: "Our Services"
- 3 detailed service cards:
  - Legal Advice (Scale icon)
  - Business Consulting (Briefcase icon)
  - Professional Coaching (Users icon)
- Each card shows: Icon, Title, Description, Pricing, "Contact" button

**3. Contact Screen:**
- Page title: "Get in Touch"
- Enquiry form
- Quick action buttons (Call & WhatsApp)
- Business hours & response time info

**4. About Screen:**
- Page title: "About Us"
- Brief company description
- Why choose us (2-3 points)
- Credentials/certifications
- Privacy policy link
- "No data collection or tracking" statement

---

## Mobile App Navigation Flow

```
[Home] → [Services] → [Contact] → [About]
   ↓         ↓            ↓          ↓
Quick     Detailed    Enquiry    Privacy
Overview   Pricing     Form       Info
```

Bottom Nav Always Visible:
- 🏠 Home
- 💼 Services  
- 📧 Contact
- ℹ️ About

---

## Accessibility & Mobile Best Practices

- Safe area insets for notched devices
- Minimum 16px base font size
- High contrast text (WCAG AA)
- Focus states for keyboard navigation
- Semantic HTML for screen readers
- Fast tap response (<100ms)
- No horizontal scrolling
- Clear error messages
- Progressive enhancement

---

## Privacy & Trust

- "No data collection" badge on Home & About
- Privacy statement in footer
- Enquiries sent via email, not stored
- Transparent about data handling
- Optional email field in contact form

---

## Technical Specifications

**Viewport:**
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1, user-scalable=no" />
```

**PWA Manifest:** Consider adding for installable app experience

**Bottom Nav CSS:**
```css
padding-bottom: env(safe-area-inset-bottom);
```

**Image Optimization:**
- Hero images: WebP format, optimized for mobile
- Icons: Inline SVG or lucide-react
- Lazy loading for images below fold

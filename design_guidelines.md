# Professional Services Mobile App Design Guidelines - Events List Style

## Design Approach: Event List / Timeline Style
**Rationale:** An events list design creates a familiar, scannable interface where each service feels like a scheduled appointment or event. This approach emphasizes clarity, quick information access, and a mobile-native feel.

---

## Core Design Elements

### A. Color Palette

**Primary Colors:**
- **Light Mode:** Deep Navy (220 25% 20%) for headings
- **Dark Mode:** Soft White (220 10% 95%) for text
- **Background Light:** Clean White (0 0% 100%)
- **Background Dark:** Rich Charcoal (220 15% 12%)

**Accent Colors:**
- **Primary Action:** Professional Blue (215 85% 55%)
- **Success/Trust:** Sage Green (150 35% 45%)
- **WhatsApp:** WhatsApp Green (142 70% 49%)
- **Event Cards:** Subtle card backgrounds with left border accents

### B. Typography

**Font Family:** System font stack
```
Primary: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif
```

**Type Scale:**
- **Service Title:** text-lg font-semibold
- **Time/Price:** text-sm font-medium (accent color)
- **Description:** text-sm text-muted-foreground
- **Meta Info:** text-xs text-muted-foreground

### C. Events List Layout

**List Item Structure:**
```
┌─────────────────────────────────┐
│ [Icon] Service Title      [>]   │
│        $Price/session            │
│        Brief description...      │
│        • Feature 1               │
│        • Feature 2               │
└─────────────────────────────────┘
```

**Spacing:**
- List items: space-y-3 or gap-3
- Item padding: p-4
- Left accent border: border-l-4
- Item separation: subtle border-b or gap

### D. Mobile Components

**Bottom Navigation:**
- Fixed at bottom: 4 items (Home, Services, Contact, About)
- Active state with accent color
- Min touch target: 44px

**Events List Card:**
- Full width with left border accent (different color per service type)
- Icon + Title + Price in header row
- Description below
- Feature bullets
- Tap to expand or navigate

**Service Types with Border Colors:**
- Legal: Blue accent border-l-blue-500
- Consulting: Purple accent border-l-purple-500
- Coaching: Green accent border-l-green-500

**Home Screen:**
- Today's featured services (3-4 cards)
- Events list style presentation
- Quick actions at top

**Services Screen:**
- Full list of all services
- Grouped by category or chronological
- Expandable details

**Contact Screen:**
- Simple form
- Quick action buttons (Call/WhatsApp)
- Event-style confirmation message

---

## Event Card Components

**Compact Card (Home):**
- Icon + Title + Price
- 1-line description
- Tap for details

**Expanded Card (Services):**
- Icon + Title + Price
- Full description
- Feature list with checkmarks
- CTA button

**Event Metadata:**
- Duration/Session length
- Starting price
- Availability indicator (optional)

---

## Interaction Patterns

- Tap card to view details
- Swipe-friendly list
- Pull-to-refresh feel
- Smooth transitions
- Active states on tap

---

## Accessibility

- High contrast borders
- Clear typography hierarchy
- Touch targets 44px+
- Semantic HTML
- Screen reader support

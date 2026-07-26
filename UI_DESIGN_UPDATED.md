# ✅ UI Design Redesigned - Minimalist Unix/Urbit Aesthetic

The entire UI has been redesigned from a vibrant gradient-heavy interface to a clean, monochrome "widget dashboard" inspired by early Unix/Plan-9 and Urbit-style interfaces.

---

## Design System

### Color Palette
- **Canvas**: Soft muted blue-gray (`#cbd5e1`)
- **Cards**: Pure white (`#ffffff`)
- **Borders**: Black (`#000000`)
- **Text**: Pure black (`#000000`), secondary gray (`#64748b`)
- **Accents**: 
  - Orange (`#f97316`) – time/warnings
  - Green (`#16a34a`) – status/success
  - Blue (`#3b82f6`) – information
- **Progress bar**: Pale blue (`#93c5fd`)

**No gradients, no saturation, no flash – just calm, functional colors.**

### Typography
- Font: System UI sans-serif (Inter fallback)
- Sizes: 13px (labels), 14px (body), 18-24px (headers)
- Weight: 600 for labels, 400 for body
- Letter-spacing: 0.5px on uppercase labels (Unix-like terseness)

### Spacing & Layout
- Card grid with 20px gaps
- 32px container padding
- Cards have 1px black borders, 0px border-radius
- Soft drop shadow under cards
- Floating white canvas on blue-gray backdrop

---

## Component Redesign

### Login Page

**Before**: Gradient backdrop, rounded corners, colored text
**After**: 
- Plain blue-gray background
- Simple white card with 1px black border
- Monospace font for input
- Black uppercase button
- Simple, institutional feel

```
┌─────────────────────────────────┐
│ REELPULSE                       │
│ Research Platform               │
│                                 │
│ Username   ┌─────────────────┐  │
│            │ demo    ________│  │
│            └─────────────────┘  │
│                                 │
│ Password   ┌─────────────────┐  │
│            │ •••••••• ______│  │
│            └─────────────────┘  │
│                                 │
│              [LOGIN]            │
│                                 │
│ Default: demo / demo            │
└─────────────────────────────────┘
```

### Dashboard Header

**Before**: Gradient background, colorful
**After**:
- White background
- Black 1px bottom border
- Title in plain black
- Simple logout button
- Minimal toolbar

### Study List Cards

**Before**: Rounded corners, colorful badges
**After**:
- Uniform square grid of white tiles
- 1px black borders
- Simple black text labels
- Monochrome badges with thin borders
- Hover effect: slight elevation, border darkens
- Expandable details with blue-gray background

Card structure:
```
┌──────────────────────────────┐
│ Study Name                   │ ◀ Simple title
│ Created 2026-07-25           │ ◀ Muted gray date
├──────────────────────────────┤
│                              │
│  2 Videos  [EXPAND]         │ ◀ Meta info
│                              │
└──────────────────────────────┘
```

### Form Elements

**Before**: Rounded borders, colored outlines
**After**:
- Sharp 1px black borders (no radius)
- Monospace font for code inputs
- Simple black text
- Clear focus state: 1px border + 1px outer glow
- Textarea with monospace for bulk paste

---

## Key Visual Changes

| Element | Before | After |
|---------|--------|-------|
| Background | White | Soft blue-gray |
| Cards | Rounded (8px), colorful | Sharp (0px), white |
| Borders | Thin gray | 1px black |
| Shadows | Multiple layers, soft | Single soft shadow |
| Buttons | Gradient, rounded | Black/white, sharp |
| Hover | Opacity change | Invert + slight lift |
| Text | Bold colors | Pure black/gray |
| Icons | Colorful emoji | Minimal (admin UI, not player) |
| Typography | Regular weight | Lighter body, 600 headers |

---

## Aesthetic Philosophy

**In one sentence:**
> "Minimalist, black-outlined, grid-of-cards system dashboard — white tiles with 1px black borders on a soft blue-gray canvas, monospace labels, restrained sans-serif type, and functional accent colors only (status dots, pale progress bar, warning orange) — nothing glossy, nothing rounded, nothing saturated."

---

## Layout Rules

1. **Cards are uniform**: ~320px min width, white background, 1px black border
2. **Spacing is generous**: 20px gaps between cards, 32px padding
3. **Text hierarchy**: Size and position, not color
4. **Buttons are textual**: Uppercase, thin borders, invert on hover
5. **Color is functional**: Green = good, orange = warning, blue = info, only
6. **Shadows are subtle**: One consistent soft shadow under cards
7. **Corners are sharp**: No border-radius except 50% for status dots
8. **Typography is quiet**: Small, gray, uppercase labels for Unix feel

---

## Files Changed

### Styling
- `App.css` – Complete rewrite of global design system
- `Login.css` – Minimalist login card
- `ResearcherDashboard.css` – Clean header + grid layout
- `StudyList.css` – Monochrome cards with simple interactions
- `CreateStudy.css` – Simple form styling

### Components
- `Login.jsx` – Updated labels, typography
- `ResearcherDashboard.jsx` – Updated text, removed gradients
- `StudyList.jsx` – Structure unchanged, styles only

---

## How It Feels

- **First impression**: Like opening a system control panel, not a website
- **Interaction**: Quiet, functional, no animations or flashiness
- **Reading**: Clean, easy, almost paper-like
- **Navigation**: Clear hierarchy through size and layout, not color

---

## Deployment

No functional changes – only CSS/styling. Build and deploy as usual:

```bash
npm run build
npm start
```

Same backend, same database, same tracking. Only the UI appearance changed.

---

## Browser Compatibility

✅ All modern browsers
✅ Full CSS support (CSS variables, grid, flexbox)
✅ Monospace fonts render correctly
✅ 1px borders crisp on all screens

---

## Next Steps

1. **Test locally**: `npm run dev`
2. **Review the look**: Does it feel like a Unix system dashboard?
3. **Deploy**: `npm start` and share
4. **Gather feedback**: Does the minimalist aesthetic work for your use case?

---

## If You Want to Adjust

All colors defined in CSS variables at top of `App.css`:
```css
:root {
  --bg-canvas: #cbd5e1;        /* Background */
  --bg-white: #ffffff;          /* Card fill */
  --text-primary: #000000;      /* Main text */
  --text-secondary: #64748b;    /* Secondary text */
  --accent-orange: #f97316;     /* Warnings */
  --accent-green: #16a34a;      /* Success */
  --accent-blue: #3b82f6;       /* Info */
}
```

Change these and rebuild to customize the entire theme instantly.

---

**Ready to ship!** The system now has a quiet, institutional look — like a research platform, not a social media app. 🖥️

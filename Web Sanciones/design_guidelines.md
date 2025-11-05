# Design Guidelines: KrakenHCF Sanctions Platform

## Design Approach
**Reference-Based Approach**: Replicating the exact visual style and layout of https://mgx-tcc9w8xtmr.mgx.world

This is a data-heavy, information-focused application requiring clear hierarchy, excellent readability, and efficient navigation through multiple sanction categories.

## Core Design Principles
1. **Information Density with Clarity**: Present extensive sanctions data in organized, scannable format
2. **Dark, Modern Aesthetic**: Sophisticated interface with gradient backgrounds and subtle glow effects
3. **Category-Based Navigation**: Clear separation of content areas through prominent tab system
4. **Visual Hierarchy**: Staff ranks and sanction severity clearly communicated through layout and typography

## Typography System

**Font Stack**: 
- Primary: Inter or similar modern sans-serif from Google Fonts
- Fallback: system-ui, -apple-system, sans-serif

**Type Scale**:
- Hero/Page Title: text-4xl to text-5xl, font-bold
- Section Headers: text-2xl to text-3xl, font-semibold
- Category Titles: text-xl, font-semibold
- Sanction Names: text-base, font-medium
- Body/Details: text-sm to text-base, font-normal
- Small Labels: text-xs, font-medium uppercase tracking-wide

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Common padding: p-4, p-6, p-8
- Section spacing: py-12, py-16, py-20
- Component margins: mb-4, mb-6, mb-8, mb-12
- Grid gaps: gap-4, gap-6, gap-8

**Container Strategy**:
- Max width: max-w-7xl for main content
- Centered: mx-auto
- Side padding: px-4 on mobile, px-6 on tablet, px-8 on desktop

## Component Library

### Header Section
- **Staff Hierarchy Display**: Horizontal list/flow showing ranks from Trial-Helper to Owner
- Arrow or chevron separators between ranks
- Prominent positioning at top of page
- Responsive: Stack vertically on mobile, horizontal flow on desktop

### Navigation Tabs
- **Primary Tab Bar**: Sticky navigation with 7 tabs (Chat, PVP, Juego, Seguridad, Externo, Staff, Permisos)
- Active state: Underline or background highlight
- Full-width on mobile, horizontal scroll if needed
- Desktop: Centered tab layout with even spacing
- Gap between tabs: gap-6 to gap-8

### Content Sections
Each category contains multiple subsections:

**Sanction Cards/Rows**:
- Grid layout: grid-cols-1 on mobile, grid-cols-2 lg:grid-cols-3 on desktop for card view
- OR: Table format with columns for: Infraction | Sanction | Duration | Responsible Rank
- Padding: p-4 to p-6 per card
- Rounded corners: rounded-lg
- Subtle border or shadow for separation
- Hover state: subtle scale or glow effect

**Category Headers**:
- Clear section dividers
- Icon or emoji prefix (⚖️, ⚔️, 🎮, 🔒, etc.)
- Text: text-xl to text-2xl, font-semibold
- Margin bottom: mb-6 to mb-8

### Information Display Format

Each sanction entry shows:
1. **Infraction Name** (primary, bold)
2. **Sanction Type** (Mute/Tempban/Ban/etc.)
3. **Duration** (15m, 1h, 7d, permanent)
4. **Responsible Rank** (Helper, Mod, Admin, etc.)

**Table Structure** (if using tables):
- Header row with column titles
- Alternating row styling for readability
- Fixed column widths where appropriate
- Responsive: Stack to cards on mobile

**Card Structure** (if using cards):
- Icon or badge at top showing severity level
- Infraction name as title
- Details grid below showing sanction, duration, rank
- Visual indicators for severity (border thickness, glow intensity)

### Footer
- "Made by" text with subtle styling
- "Explore More" link or CTA
- Centered layout
- Minimal padding: py-8 to py-12

## Visual Effects

**Glow/Neon Effects**:
- Subtle text-shadow or box-shadow on active elements
- Glow on hover states for interactive elements
- Emphasis on high-severity sanctions (permanent bans)

**Gradients**:
- Background: Diagonal or radial gradients
- Section dividers: Gradient borders or separators

**Animations**:
- Tab switching: Smooth fade transitions (300-400ms)
- Card hover: Subtle lift (translate-y-1) with increased glow
- Content loading: Fade in effect

## Layout Specifications

**Page Structure**:
```
1. Header with Staff Hierarchy (full-width, py-8 to py-12)
2. Navigation Tabs (sticky, full-width, py-4)
3. Content Area (max-w-7xl, mx-auto, px-4 to px-8)
   - Category sections with spacing between (mb-12 to mb-16)
   - Each category contains multiple sanction entries
4. Footer (full-width, py-8 to py-12)
```

**Grid System for Sanctions**:
- Desktop: 3-column grid for shorter entries, 2-column for detailed ones
- Tablet: 2-column
- Mobile: Single column
- Gap: gap-4 to gap-6

## Responsive Breakpoints
- Mobile: Base styles (< 768px)
- Tablet: md: (768px - 1024px)
- Desktop: lg: (1024px+)
- Wide: xl: (1280px+)

## Images
**No hero image** - This is a documentation/reference platform focused on information display. The visual interest comes from the UI design, gradients, and organized layout rather than imagery.

## Accessibility
- High contrast text against backgrounds
- Clear focus states on all interactive elements
- Keyboard navigation support for tab system
- ARIA labels for navigation and content sections
- Semantic HTML structure (nav, section, article elements)

## Key Differentiators
- **Tab-based organization** instead of traditional scrolling sections
- **Data table aesthetic** with modern card alternatives
- **Gaming/tech-focused** design language (sharp edges, glow effects, bold typography)
- **Information-first** presentation without marketing fluff
- **Comprehensive reference** - all 191 lines of sanctions visible and organized
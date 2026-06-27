---
name: Resonance
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#c7c4d8'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#918fa1'
  outline-variant: '#464555'
  surface-tint: '#c3c0ff'
  primary: '#c3c0ff'
  on-primary: '#1d00a5'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#4d44e3'
  secondary: '#89ceff'
  on-secondary: '#00344d'
  secondary-container: '#00a2e6'
  on-secondary-container: '#00344e'
  tertiary: '#ffb695'
  on-tertiary: '#571f00'
  tertiary-container: '#a44100'
  on-tertiary-container: '#ffd2be'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#c9e6ff'
  secondary-fixed-dim: '#89ceff'
  on-secondary-fixed: '#001e2f'
  on-secondary-fixed-variant: '#004c6e'
  tertiary-fixed: '#ffdbcc'
  tertiary-fixed-dim: '#ffb695'
  on-tertiary-fixed: '#351000'
  on-tertiary-fixed-variant: '#7b2f00'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display-lg:
    fontFamily: Outfit
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Outfit
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Outfit
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Outfit
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2.5rem
  xl: 4rem
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style

This design system is built for a high-end, AI-driven professional tool. The brand personality is **intelligent, sophisticated, and adaptive**. It positions the user as an elite candidate by providing a UI that feels like a premium workspace rather than a generic utility.

The aesthetic blends **Modern Minimalism** with **Refined Glassmorphism**. The interface relies on depth through translucency and thin, high-contrast borders rather than heavy shadows. The emotional response should be one of confidence and precision—evoking the feeling of a bespoke digital tailor. 

**Key Visual Principles:**
- **Clarity over Clutter:** High whitespace and purposeful grouping.
- **Glassmorphic Depth:** Functional use of `backdrop-filter` to separate editing layers from the canvas.
- **Micro-Interactions:** Subtle scale transitions and border-glow effects upon AI "magic" moments.

## Colors

The palette is anchored by **Indigo (#4F46E5)** to represent intelligence and stability. A secondary **Cyan (#0EA5E9)** is used sparingly for AI-enhanced states and progress indicators. 

The system defaults to a **Dark Mode** "Pro" experience, using **Slate (#0F172A)** as the primary canvas. In **Light Mode**, we use a crisp **Ghost White (#F8FAFC)**. 

**Color Application:**
- **Primary:** Used for main actions, active states, and focus rings.
- **Surface:** Semi-transparent versions of the background color (e.g., `rgba(15, 23, 42, 0.7)`) are used for glassmorphic panels.
- **Borders:** Use low-opacity whites (in dark mode) or slates (in light mode) to create the "glass" edge effect.

## Typography

This design system utilizes a dual-font strategy. **Outfit** is used for headings to provide a geometric, modern flair that feels "engineered." **Inter** is used for all body and UI text to ensure maximum legibility at small sizes, especially within dense resume data.

**Hierarchy Rules:**
- Use **Display-LG** only for marketing hero sections or major dashboard greetings.
- **Label-MD** should be used for section headers within the resume editor, paired with a subtle 50% opacity.
- **Body-MD** is the standard for all input fields and resume content.

## Layout & Spacing

The layout utilizes a **12-column fluid grid** for the main dashboard, but switches to a **fixed-width "Paper Canvas"** model (centered) for the actual resume preview to simulate real-world printing constraints.

**Adaptive Rules:**
- **Desktop:** 24px gutters with 48px page margins. The sidebar editor occupies a fixed 400px width on the left, with the resume preview fluidly centering in the remaining space.
- **Tablet:** The sidebar collapses into a bottom sheet or hidden drawer to prioritize the document view.
- **Mobile:** Single column layout with 16px horizontal margins.

## Elevation & Depth

In this design system, depth is not created with traditional black shadows, but through **Tonal Stacking** and **Backdrop Blurs**.

1.  **Level 0 (Canvas):** The base background color.
2.  **Level 1 (Panels):** A translucent layer with `backdrop-filter: blur(12px)` and a 1px solid border at 10% opacity.
3.  **Level 2 (Floating/Modals):** A more opaque layer with a soft, tinted glow (Primary color at 5% opacity) extending 20px around the container.

Avoid using heavy drop shadows. Instead, use a "Inner Glow" on buttons to make them feel slightly extruded.

## Shapes

The shape language is consistently **Rounded**. We use a 0.5rem (8px) base radius for small components like tags and inputs, while main containers and "cards" use a much larger 1.5rem (24px) radius to emphasize the friendly, modern aesthetic.

**Component Radius Mapping:**
- **Buttons/Inputs:** `rounded-lg` (1rem / 16px)
- **Modals/Large Panels:** `rounded-xl` (1.5rem / 24px)
- **Chips/Status Badges:** Full pill-shape.

## Components

### Buttons
- **Primary:** Solid Indigo background with a subtle white inner-border (0.5px) to catch light. On hover, the background brightens and the shadow glow increases.
- **Ghost:** Transparent background with a thin border. On hover, fills with a 5% opacity of the primary color.

### Input Fields
- Backgrounds are slightly darker than the canvas in light mode, or slightly lighter in dark mode. 
- **Focus State:** The border transitions to the Primary Indigo, accompanied by a 2px outer glow (halo) of the same color at 20% opacity.

### Cards & Panels
- All cards must use `backdrop-filter: blur(16px)`.
- Borders should be a gradient: Top-left to bottom-right, transitioning from `rgba(white, 0.2)` to `rgba(white, 0.05)`.

### AI "Shapeshift" Feedback
- When the AI is tailoring a section, use a "shimmer" gradient animation across the card border using the Primary and Secondary accent colors.

### Progress Indicators
- Use thin, 4px rounded bars. The filled portion should be a linear gradient from Secondary to Primary color.
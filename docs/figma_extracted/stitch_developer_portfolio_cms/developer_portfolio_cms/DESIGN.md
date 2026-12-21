---
name: Developer Portfolio & CMS
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1b1b1b'
  on-surface-variant: '#4c4546'
  inverse-surface: '#303030'
  inverse-on-surface: '#f1f1f1'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#5e5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e1dfdf'
  on-secondary-container: '#626262'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1b1b'
  on-tertiary-container: '#848484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e4e2e2'
  secondary-fixed-dim: '#c7c6c6'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#464747'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1b1b1b'
  on-tertiary-fixed-variant: '#474747'
  background: '#f9f9f9'
  on-background: '#1b1b1b'
  surface-variant: '#e2e2e2'
typography:
  display-xl:
    fontFamily: Manrope
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.05'
    letterSpacing: -0.03em
  display-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.5'
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.5'
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 24px
  margin: 32px
  space-xs: 4px
  space-sm: 8px
  space-md: 16px
  space-lg: 24px
  space-xl: 48px
  space-2xl: 96px
---

## Brand & Style

This design system establishes a strict, uncompromising black and white editorial aesthetic tailored for a senior full-stack developer portfolio and CMS admin panel. The design style merges brutalist clarity with editorial precision, prioritizing raw typography, high-contrast layouts, and absolute functional efficiency. 

The emotional response is authoritative, intellectually rigorous, and calm. The UI acts as a neutral canvas that lets code, case studies, and content dictate the visual hierarchy. Surfaces are divided by razor-sharp borders and absolute monochromatic contrasts, eliminating decorative noise in favor of unyielding utility.

## Colors

The color palette is strictly restrained to an achromatic scale, utilizing absolute black, pure white, and calibrated neutral grays. 

In light mode, the canvas is set to pure white (`#FFFFFF`), anchored by primary text at `#000000` and secondary text at `#666666`. Structural boundaries and card containers use sharp, low-contrast borders (`#E5E5E5`) over subtle secondary surfaces (`#F8F8F8`).

In dark mode, the environment inverts to a deep obsidian background (`#0A0A0A`), elevated surfaces of `#141414`, crisp white text, and `#A3A3A3` for secondary copy, divided by precise charcoal borders (`#2A2A2A`).

## Typography

The typographic hierarchy relies on a purposeful tri-font system. **Manrope** drives all editorial headings with distinct geometric weight and modern authority. **Inter** serves as the universal workhorse for body copy, balancing legibility across dense CMS dashboards and long-form portfolio case studies. **JetBrains Mono** handles all technical metadata, code snippets, counters, timestamps, and table schemas.

On mobile viewports, scale down display sizes aggressively (`display-xl` shifts to 40px, `display-lg` to 32px) to prevent awkward wrapping, while maintaining rigid line-heights.

## Layout & Spacing

This design system uses a precise 12-column fluid grid system paired with strict editorial margins. The layout embraces structural breathing room, utilizing heavy vertical rhythm (`space-xl` and `space-2xl`) between major portfolio sections, while keeping the CMS admin views compact and data-dense using tight increments (`space-sm` and `space-md`).

Breakpoints are defined at Mobile (0–640px), Tablet (641–1024px), and Desktop (1025px+). Outer margins scale down from 32px on desktop to 16px on mobile to maximize viewport utilization for code editors and data tables.

## Elevation & Depth

Depth is conveyed exclusively through low-contrast outlines and tonal surface shifts, entirely avoiding drop shadows or skeuomorphic effects. 

Hierarchy is established via structural borders (`#E5E5E5` in light mode, `#2A2A2A` in dark mode) and subtle background zoning (alternating between pure white/obsidian and secondary surfaces `#F8F8F8`/`#141414`). Floating elements such as dropdown menus or tooltips utilize a crisp 1px solid border with zero blur or elevation shadows, preserving the uncompromising editorial contract.

## Shapes

The shape language is strictly controlled, leaning toward sharp corners or minimal, restrained rounding (`rounded-sm` to `rounded-md`, translating to 2px–4px radii). 

Container corners never feel bubbly or soft; instead, they project architectural precision. Buttons, cards, and input fields feature subtle radii to prevent harsh sub-pixel rendering artifacts while maintaining an industrial, developer-first aesthetic.

## Components

- **Buttons:** Rendered in high-contrast solid black (`#000000` on `#FFFFFF` in light mode; inverted in dark mode) for primary actions, and ghost-bordered transparent styles for secondary actions. On hover, invert background and text colors instantly without transition easing.
- **Inputs & Forms:** Built with a 1px solid border, subtle inner padding, and JetBrains Mono for internal values or numerical inputs. Focus states trigger an immediate 2px solid black/white border with zero glow or ring effects.
- **Cards:** Content containers framed by a clean 1px border, featuring generous internal padding and stark typographic hierarchies. Portfolio project cards feature sharp metadata headers in JetBrains Mono.
- **Tables:** Data-dense CMS tables utilize bottom-only border rules (`1px solid #E5E5E5`), alternating row backgrounds for scanability, and right-aligned numeric metadata.
- **Chips & Tags:** Small, monospace identifiers enclosed in tight 1px borders, used for tech stacks (e.g., `TypeScript`, `Next.js`, `GraphQL`).
- **Checkboxes & Radios:** Sharp 0px or 2px rounded squares/circles, using solid black/white fill states upon selection.
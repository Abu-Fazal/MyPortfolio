# Sushi Design System

This repository applies the Zomato Sushi design principles through a Monochrome token implementation. This document is the repository reference for design-system changes and implements ADR-014.

## Atomic layers

Build UI through the five layers in this order: **atoms** are individual controls and text primitives; **molecules** combine atoms into small controls; **organisms** compose reusable interface sections; **templates** define page structure; **pages** bind templates and organisms to application data. Imports flow from lower layers toward higher layers only. Feature pages should compose shared layers instead of duplicating them.

## Typography

Use the nine Sushi scale values in `DESIGN_TYPOGRAPHY`: 100 = 11pt, 200 = 12pt, 300 = 13pt, 400 = 15pt, 500 = 17pt, 600 = 19pt, 700 = 21pt, 800 = 24pt, and 900 = 27pt. Use Regular (400), Medium (500), or SemiBold (600) weights. Semantic aliases may point to these scale values.

## Color

Use the six token families in `DESIGN_COLORS`: Red (#E23744), Yellow (#F8D149), Blue (#2781E7), Teal (#009999), Coal (#1C1C1C), and Grey (#4F4F4F). Each family has shades 100 through 900. White is available for surfaces and contrast. Use named tokens in components and feature pages; do not add raw hex colors there.

## Shared implementation

`frontend/src/design-system/foundations/tokens.js` is the source for palette, typography, spacing, and elevation values. `frontend/tailwind.config.js` exposes those tokens to components. The design-system validator checks the required governance references, token anchors, typography scale, atomic import direction, and raw hex usage in UI source.

Before changing tokens or UI, preserve the five-layer structure and update this reference when the standard itself changes.

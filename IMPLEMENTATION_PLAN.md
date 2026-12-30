# Implementation Plan — Rack Storage Solutions 3D Rack Configurator

## 1. Architecture & Stack
- **Framework:** React 18 + TypeScript + Vite 6
- **Styling:** Tailwind CSS v3 with custom industrial design tokens (`#151D2B` Industrial Navy, `#E97824` Safety Orange, Steel Grey palette, Clean White, light neutral surfaces)
- **3D Engine:** Three.js + `@react-three/fiber` + `@react-three/drei` (lazy-loaded 3D viewport with WebGL capability guard & GPU resource disposal)
- **Routing:** `react-router-dom` v6 with SPA fallback configured for Cloudflare Workers (`wrangler.jsonc` using `[assets]` with `not_found_handling = "single-page-application"`)
- **State Persistence:** `localStorage`-backed Context providers for Language (`en`/`ur`), Configurator state, and Multi-Product Order Builder (switching language never resets configuration or order items).

## 2. Implementation Stages
1. **Stage 1 — Project Scaffold & Asset Preservation:** Initialize Vite + React + TypeScript + Tailwind + R3F + Drei + Cloudflare Wrangler config; download and store existing demo product/gallery `.webp` assets locally in `public/img/` with graceful SVG fallbacks.
2. **Stage 2 — Design System & Bilingual Engine:** Implement industrial typography (`Archivo` + `Inter` + `Noto Nastaliq Urdu`), theme tokens, LTR/RTL layout switching, and comprehensive English/Urdu dictionaries.
3. **Stage 3 — Product Templates & Pricing/Quotation Engine:** Define structured templates for all 14 products across the 8 required rack categories, including allowed dimension limits (mm), default structures, available profiles/materials/colors, structural compatibility validator, and verified quotation-mode pricing engine (`"Price available on quotation."`).
4. **Stage 4 — Hybrid Procedural 3D Rack Configurator:**
   - Dynamic procedural 3D steel rack builder generating uprights (C-channel, Heavy Box, Slotted Angle), beams (Step, Box, Channel) with end connectors & lock pins, diagonal/X/horizontal bracing, bolted base plates, shelf panels (Powder-Coated Steel, Galvanized, Wire Mesh, Engineered Wood/MDF, Stainless Steel) with under-shelf ribs, and category-specific structural adaptations (cantilever arms, pharmacy dividers, locker doors, carton flow rollers, pallet supports).
   - **Realistic Mode:** PBR painted/metallic/wood materials, procedural studio environment lighting (`Lightformer`s), accurate shadows, contact shadows.
   - **Engineering Mode:** Technical blueprint presentation, crisp edge lines, live 3D dimension callouts (Height, Width, Depth, shelf elevations & clearances), component visibility toggles.
   - **Camera Controls:** 360° orbit, zoom, pan, touch gestures, animated presets (Isometric, Front, Side, Top, Reset), and PNG snapshot export.
5. **Stage 5 — Configurator UI & Multi-Product Order Builder:**
   - Desktop 3-column layout + Mobile touch-optimized collapsible layout with fixed Add to Order bar.
   - Multi-item Order Drawer/Page with quantity editing, item removal, customer details (Name, Phone, City, Installation Required, Notes), configuration reference IDs, bilingual summary preview, and verified WhatsApp URL-encoded dispatch (`923251960000`) with popup-block fallback.
6. **Stage 6 — Full Website Integration:** Upgrade Homepage, Shop, Product Detail (with interactive 3D preview), About, Contact, Project Gallery, Reviews, Privacy Policy, Terms & Conditions, Header, and Footer.
7. **Stage 7 — QA, Build & Verification:** Run TypeScript check, Vite production build, and live browser verification of desktop/mobile layouts, 3D modes, dimension updates, order builder, WhatsApp encoding, and English/Urdu RTL switching.

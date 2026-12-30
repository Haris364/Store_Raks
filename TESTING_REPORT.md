# Testing & QA Report — Rack Storage Solutions

**Date:** 2026-12-30  
**Target:** Production build (`npm run build` → `dist/`) served locally at `http://127.0.0.1:4173/`

## 1. Static Verification
- **TypeScript (`npm run typecheck`):** PASS — 0 errors.
- **Production Build (`npm run build`):** PASS — clean bundle with code-split lazy 3D viewport (`RackViewport3D` + `three-vendor`).

## 2. Live Browser QA Results
| Area | Test Performed | Result |
|---|---|---|
| **Homepage (`/`)** | Verified HTTP 200, 0 console errors, all 20 images loaded (`naturalWidth > 0`), interactive 3D preview canvas rendered | **PASS** |
| **3D Configurator (`/configurator`)** | Verified Realistic mode WebGL rendering, live dimension sliders (H/W/D in mm), shelf `+`/`-`, Structure tab (uprights, beams, bracing), Appearance tab (colors, materials), immediate 3D + summary sync | **PASS** |
| **Engineering Mode** | Switched to Engineering mode; verified 3D dimension callouts (`H`, `W`, `D`, `L1`–`L4` mm) and component visibility toggles (`Uprights`, `Beams`, `Bracing`, `Shelves`, `Base Plates`, `Dimensions`) | **PASS** |
| **Camera Controls** | Tested `Front`, `Side`, `Top`, `Isometric`, and `Reset` presets with smooth transitions and zero errors | **PASS** |
| **Multi-Product Order Builder** | Added 2 distinct configured racks (`Pallet rack` + `Pharmacy rack`) with unique Ref codes (`RSS-XXXX`), verified `"Price available on quotation."`, entered customer details (Name, Phone, City, Installation Required), verified live WhatsApp summary preview & URL encoding | **PASS** |
| **Bilingual English / Urdu (RTL)** | Toggled `اردو` → verified `<html lang="ur" dir="rtl">`, Urdu labels, and preservation of both active 3D configuration and order cart items (`2`), then toggled back to English | **PASS** |
| **All Routes** | Verified `/shop`, `/product/pallet-rack`, `/about`, `/contact`, `/privacy`, `/terms` render cleanly with 0 console errors | **PASS** |
| **Mobile Responsiveness (`390×844`)** | Verified 3D viewport, collapsible configuration controls, fixed bottom `Add to Order` bar, and 0 horizontal overflow | **PASS** |

## 3. Post-QA Polish Fixes Applied
1. Shortened configurator tab labels (`Model`, `Size`, `Structure`, `Finish` / Urdu equivalents) to eliminate minor horizontal clipping on compact widths.
2. Hid the floating WhatsApp FAB on mobile `/configurator` screens so it never overlaps configurator tabs (while keeping the dedicated `Request Quotation on WhatsApp` action and fixed `Add to Order` bar).

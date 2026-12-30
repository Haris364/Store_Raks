# Existing Features Inventory — Rack Storage Solutions

All features observed on `https://rack-storage-solutions-demo.sohaib-samad26.workers.dev/` are inventoried below and preserved in the upgraded platform.

## 1. Pages & Routes
| Existing Route | Preserved / Upgraded Route | Purpose |
|---|---|---|
| `/` | `/` | Homepage with hero, interactive 3D preview entry, product catalog, gallery, review, contact |
| `/#shop` | `/shop` & `/#shop` | Filterable & searchable product catalog across all 14 products |
| *(New)* | `/configurator` & `/configurator/:productId` | Full-screen Advanced 3D Rack Configurator |
| *(New)* | `/product/:productId` | Dedicated product detail page with live 3D preview and "Customize in 3D" |
| `/about` | `/about` | About Rack Storage Solutions (EN & UR) |
| `/contact` | `/contact` | Contact details, quick quotation checklist, direct call & WhatsApp (EN & UR) |
| `/privacy` | `/privacy` | Privacy policy draft notice & data usage disclosure |
| `/terms` | `/terms` | Terms & conditions draft notice |

## 2. Existing Product Catalog (14 Products)
1. **Supermarket display rack** (`سپر مارکیٹ ڈسپلے ریک`) — Supermarket Racks
2. **Pallet rack** (`پیلیٹ ریک`) — Warehouse Pallet Racks
3. **Pharmacy rack** (`فارمیسی ریک`) — Pharmacy Racks
4. **Long span shelving** (`لانگ اسپین شیلفنگ`) — Heavy-Duty Racks
5. **Grocery wall rack** (`گروسری وال ریک`) — Shop Display Racks
6. **Cantilever rack** (`کینٹی لیور ریک`) — Heavy-Duty Racks
7. **File and record rack** (`فائل اور ریکارڈ ریک`) — Office Racks
8. **Mezzanine floor** (`میزنائن فلور`) — Warehouse Pallet Racks
9. **Cosmetic display rack** (`کاسمیٹک ڈسپلے ریک`) — Shop Display Racks
10. **Carton flow rack** (`کارٹن فلو ریک`) — Warehouse Pallet Racks
11. **Kitchen and store room rack** (`کچن اور اسٹور روم ریک`) — Home Storage Racks
12. **Plastic bin rack** (`پلاسٹک بن ریک`) — Industrial Shelving
13. **Slotted angle rack** (`سلاٹڈ اینگل ریک`) — Industrial Shelving
14. **Staff lockers** (`اسٹاف لاکر`) — Office Racks

## 3. Existing Interactive Features
- **English / Urdu Toggle:** Persisted in `localStorage`, toggles `dir="rtl"` and `lang="ur"` with Noto Nastaliq Urdu font while preserving LTR formatting for phone numbers, email, and technical codes.
- **Product Search & Category Filtering:** Live search and category filter pills.
- **Multi-Item Order Drawer:** Add/remove items, adjust quantities, enter customer name and city, send URL-encoded summary to `https://wa.me/923251960000?text=...`.
- **Project Gallery Lightbox:** 5 showcase images with expandable lightbox view and transparent note regarding additional finished project photos.
- **Customer Review Modal:** Verified Facebook review by Syed Ali with full summary bullets in English and Urdu.
- **Floating WhatsApp Contact Button:** Quick direct inquiry to `+923251960000`.

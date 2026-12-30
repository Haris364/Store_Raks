# Assets & Licensing Documentation — Rack Storage Solutions

## 1. Procedural 3D Models & Textures (Original)
All interactive 3D rack structures, beams, uprights, bracing, base plates, shelf panels, cantilever arms, pharmacy dividers, locker compartments, mezzanine guardrails, and engineering dimension callouts are generated **procedurally in TypeScript / Three.js** (`src/components/configurator/RackModel3D.tsx` and `src/components/configurator/proceduralTextures.ts`).
- **License:** Original project code (zero copyrighted or paid third-party 3D models).
- **Textures:** Wire mesh alpha grid, teardrop upright slots, and engineered wood grain are generated on-device via HTML5 Canvas (`THREE.CanvasTexture`) and disposed on unmount.

## 2. Preserved Company Photography & Graphics (`public/img/`)
Downloaded directly from the existing Rack Storage Solutions demo (`https://rack-storage-solutions-demo.sohaib-samad26.workers.dev/img/`) to preserve existing product imagery and gallery posts locally:
- `warehouse.webp` (Hero background)
- `icon.svg` (Brand favicon)
- 14 Product images: `supermarket.webp`, `pallet.webp`, `pharmacy.webp`, `longspan.webp`, `wall.webp`, `cantilever.webp`, `file.webp`, `mezzanine.webp`, `cosmetic.webp`, `flow.webp`, `kitchen.webp`, `bins.webp`, `slotted.webp`, `lockers.webp`
- 5 Project gallery images: `post1.webp`, `post2.webp`, `post3.webp`, `post4.webp`, `post5.webp`

## 3. Open-Source Libraries & Fonts
- **React / React DOM / React Router:** MIT License
- **Three.js / @react-three/fiber / @react-three/drei:** MIT License
- **Tailwind CSS / Vite / TypeScript:** MIT License
- **Lucide React Icons:** ISC License
- **Google Fonts (`Archivo`, `Inter`, `Noto Nastaliq Urdu`):** SIL Open Font License (OFL)

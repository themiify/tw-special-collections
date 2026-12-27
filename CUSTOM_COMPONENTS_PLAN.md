# Fashion storefront component plan

The bundle ships one component, `categories-grid`. All three templates configure that same element. Its strongest use case is visual navigation among clothing departments. It also supports a decorative video tile. The missing shopping moments are evaluating a garment, buying a styled outfit, choosing a size, understanding materials, shopping a demonstration and finding products for an occasion.

The grid inherits the storefront font, uses near-black headings and buttons, a 12px default image radius, 16px side gutters, and changes spacing at 768, 1025 and 1200px. No shared product card, currency formatter or React route is present. Its mobile strip uses CSS scrolling. New galleries need their own Swiper integration.

## Proposed sections

Paths below are relative to `src/components/` in the bundle. Each directory would expose an `index.ts` registration entry. The React storefront's paths and design tokens require inspection if that project is selected.

| Section and directory | Merchant purpose and composition | Merchant controls | Salla integration and overlap |
| --- | --- | --- | --- |
| The Signature Piece · قطعة الموسم · `signature-piece/` | Launch one garment. Pair a full-length portrait with a purchase column, or place a wide campaign above a compact product strip. Use a dedicated crop on phones. | Product, heading, editorial note, desktop/mobile image, focal point, composition, text alignment, product visibility and CTA | Use the selected product and native purchase flow. The existing banner has no product information. |
| Shop the Look · تسوّق الإطلالة · `shop-the-look/` | Sell coordinated pieces from one photograph. Offer image hotspots with an in-flow detail panel or an annotated outfit index. On phones, keep the selected product below the image. | Look image and alt text, repeatable hotspot coordinates, garment labels, products, initial selection, marker treatment, panel placement and CTA | Resolve each marker to a selected product. Department tiles cannot connect individual garments within a photograph. |
| Fit & Measure · دليل القصّة والمقاس · `fit-and-measure/` | Reduce sizing uncertainty. Offer a measurement table with an illustrated measuring guide, or a size selector with measurements for one size. | Measurement names, units, merchant-entered dimensions, sizes, measuring illustration, fit notes, default size and guide link | Merchant-authored garment measurements. An optional product link provides a path back to purchase. Replaces curated collections, which would duplicate the grid. |
| Material Notes · حكاية الخامة · `material-notes/` | Explain construction and care. Pair a fabric detail with a ruled list of notes, or let each chapter reveal its own detail photograph and caption. | Intro, chapter titles, detail images, captions, care instructions, initial chapter, media position, appearance and optional CTA | Merchant content and optional store destination. Adds long-form product education. |
| In Motion · القطعة بالحركة · `in-motion/` | Demonstrate drape, movement or styling. Offer a featured player with a chapter list or a vertical-film Swiper gallery. Load video on demand from its poster. | Clips, posters, accessible titles, captions, related products, initial mute, gallery spacing, navigation, pagination and responsive slide count | Use native video controls and a native product surface. The existing decorative banner has neither shopper-controlled playback nor product selection. |
| Dress for the Occasion · اختاري حسب المناسبة · `occasion-edit/` | Browse an edit for work, travel or an evening out. Offer an occasion index beside the active assortment or an inline mobile-friendly disclosure per occasion. | Group labels, intro, optional image, category or selected products, initial group, display limit, empty state and browse-all destination | Load genuine category or product selections. This exposes the assortment within the page and supports multiple edits using the same department. |

## Visual references

COS Atelier pairs full silhouettes with close garment details. The signature section uses those two image roles to separate styling from inspection. [COS Atelier](https://www.cos.com/en-eu/women/cos-atelier)

Prestige's lookbook documents the interaction between a styled photograph and selected products. The proposed outfit index gives keyboard and small-screen shoppers a text route to the same items. [Prestige lookbook](https://gototheme.com/themes/prestige/homepage-sections/add-lookbook/)

## Integration decision

Twilight Bundles 0.1.63 discovers `src/components/<name>/index.ts` and injects a registration call on the component class. React storefronts consume installed bundles through a dedicated home block. The open project has its own bundle manifest and lockfile. The choice of a React storefront section or a React-backed bundle element determines how settings, dependencies and release artifacts reach merchants. [Salla home blocks](https://docs.salla.dev/twilight/react/components/home-blocks)

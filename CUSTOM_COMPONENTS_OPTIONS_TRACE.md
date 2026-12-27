# Merchant option verification

All six components preserve their existing manifest identifiers, field schemas, and Salla catalog integrations while adding seven standardized motion customization fields (`motion_enabled`, `motion_intensity`, `motion_speed`, `motion_style`, `image_reveal`, `motion_parallax`, `motion_hover`) reflected via `data-*` attributes and `--motion-*` CSS custom properties on `<section>`.

## Shared Motion Options (All 6 Components)

- `motion_enabled`: Toggles GSAP entrance/scroll animations (`data-motion="on|off"`). When `false`, all content renders at full opacity without clipping.
- `motion_intensity`: Scales translation distances and parallax amplitude (`subtle`, `balanced`, `expressive`).
- `motion_speed`: Scales timeline durations and CSS `--motion-duration` (`slow`, `normal`, `crisp`).
- `motion_style`: Selects easing curves (`editorial`, `architectural`, `fluid`).
- `image_reveal`: Selects photo mask entrance (`curtain`, `iris`, `scale`, `none`).
- `motion_parallax`: Enables/disables ScrollTrigger scrub parallax/scale (`data-parallax="on|off"`).
- `motion_hover`: Enables/disables hover micro-interactions (`data-hover="on|off"`).

## signature-piece

`heading`, `intro` and `caption` populate the overlapping editorial header, plate metadata, and figcaption. `image`, `mobile`, `alt` and `focus` control picture sources, alternative text and object position. `layout` selects the portrait spread or campaign strip. `show_product` gates the selected `product` IDs passed into `salla-products-list`. `link` and `cta` produce a labeled architectural CTA only when both are supplied. `surface` and `ink` set the section colors.

## shop-the-look

`items` supplies the garment index and dossier. `title`, `note` and `product` follow the active index into the detail panel. `x` and `y` anchor each reticle pin in physical image coordinates in either language. `initial` selects a bounded starting row. `layout` switches between `pins` and `index`. `image` and `alt` supply the lookbook photograph. `heading`, `intro`, `surface` and `ink` apply to the section header and surface.

## fit-and-measure

`layout` switches the specification `table` to a `selector` definition list. `items.size`, `width` and `height` feed both displays. `initial` bounds the selected row. `unit` and `convert` initialize and enable unit conversion from stored centimetres. `across` and `length` label dimensions (`A` and `B`). `image` replaces the SVG tailoring blueprint and `alt` describes it. `heading`, `intro`, `link`, `cta`, `surface` and `ink` control the header, destination and section colors.

## material-notes

`layout` chooses `ledger` or `chapters`. `initial` selects the starting chapter. `items.title`, `note` and `care_note` supply heading, prose and care callout copy. `care` gates the care callout. `detail` and `caption` replace the opening `image` and `alt` for an illustrated chapter. `heading`, `intro`, `link`, `cta`, `surface` and `ink` control the introduction, destination and section colors.

## in-motion

`layout` switches a `featured` cinema player with scene reel index to a Swiper `gallery`. `items.title`, `note` and `poster` feed each story. `clip` mounts a native `<video>` player on demand, `captions` adds a WebVTT track and `muted` sets initial audio. `products` gates each `product` selection. `desktop`, `gap`, `arrows` and `pagination` configure the local Swiper instance and live progress bar. `heading`, `intro`, `surface` and `ink` control header and colors.

## occasion-edit

`layout` switches an `index` spread to `disclosure` rows. `initial` selects a bounded edit. `items.title`, `note`, `image` and `alt` describe each group. `product_source` (with `source` fallback) selects the native list source, `category` or `product` supplies real store IDs and `limit` bounds results. `items.link` and `cta` render each group destination. `heading`, `intro`, `surface` and `ink` control the introduction and section colors.

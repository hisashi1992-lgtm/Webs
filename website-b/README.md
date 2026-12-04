# WAGO SUPPLY preview

Source: Figma WAGO-SUPPLY, section 02 / E-commerce Screens & User Flows (2044:1218).

Static hash-based demo, with catalog, product, wishlist, cart, login/profile and checkout flows. Data is illustrative; no backend, payments or authentication. Cart and wishlist stay in localStorage; profile is session memory only. Catalog USD-style '$' prices and tee RM prices follow Figma labels, and mixed currencies are displayed separately rather than combined.

Known gaps: 10 unique original Figma photo layers have been exported as local JPG assets. Catalog, product gallery, cart, wishlist confirmation, login and account avatar now use these local assets. Login shares the same photo source as the product gallery; other catalog products only have their catalog image available, so their gallery repeats it. Photo resolution is optimized for the preview. Original vector icons and member-card artwork are not yet ported. Full visual comparison and browser rendering have not been verified. Urbanist font is not bundled. Full secondary account screens and payment are demo placeholders. No browser end-to-end test performed.

Brand assets: exact Figma top-navigation lockup (188×36 SVG, outlined wordmark) and original monogram (36×36 SVG) used as the site favicon. No external asset URL.

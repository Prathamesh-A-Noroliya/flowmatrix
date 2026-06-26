# FlowMatrix AI - Landing Page

A premium dark enterprise SaaS landing page for FlowMatrix AI, a control tower for automated data teams.

## Competition Alignment
- **Aesthetic**: Premium dark enterprise SaaS ("Oceanic Noir", "Nocturnal Expedition", etc) combined with soft UI elements for depth.
- **Core Architecture**: React + Vite + Tailwind CSS + plain CSS.
- **Constraints Respected**: No TypeScript, no external UI/animation/icon libraries, no Google Fonts imports, no CDN assets, no remote images, no stock imagery, no videos.
- **Features Implemented**: 
  - Bento grid that turns into an accordion natively preserving context lock.
  - Vanilla React Pricing Engine mapping price matrices without full app re-renders.
  - CSS-only animations respecting `prefers-reduced-motion` queries.
- **Accessibility**: Semantic HTML throughout, strong focus-visible states for keyboard navigation, `aria-expanded`/`aria-controls` attributes for custom interactive elements, and properly labeled toggles.

## Assets & Styling
- Local SVG assets are parsed dynamically using an inline CSS mask pattern, allowing dynamic recoloring using standard Tailwind text utility classes.
- The font stack fallback system honors the core identity, preserving structure without hitting external APIs or remote CDNs.
- Subtle glassmorphism, depth glow, and precise gradients are achieved fully in custom CSS combined with Tailwind structure.
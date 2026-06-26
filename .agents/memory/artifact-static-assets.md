---
name: Artifact static asset paths
description: Artifact apps need static files inside the artifact public folder and URL paths prefixed with the Vite base URL.
---

When an artifact app loads local images or SVGs, store the files in the artifact's own `public/` tree and build URLs from `import.meta.env.BASE_URL`.

**Why:** Root-relative URLs and workspace-root static folders can render as broken images in artifact-routed previews even when the files exist elsewhere in the repl.

**How to apply:** Put assets under the artifact's `public/` directory, then reference them with `${import.meta.env.BASE_URL}...` so dev, preview, and build all resolve the same way.
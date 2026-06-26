---
name: Vite public asset imports
description: Public CSS assets under /assets should not be imported from source styles in Vite builds.
---

Vite's CSS pipeline may treat `@import url('/assets/...')` in source CSS as a filesystem path instead of a public URL.

**Why:** This caused a production build failure even though the files existed in `public/assets/`.

**How to apply:** Keep public asset tokens out of source CSS imports. Inline the needed variables into local CSS, or reference public assets only in browser-facing markup and runtime URLs.
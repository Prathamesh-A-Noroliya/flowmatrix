# FrontEnd Battle Replit Asset Folder

This folder is ready to upload into the root of your React/Vite Replit project.

## Structure

```txt
public/
└── assets/
    ├── svg/          # 14 extracted SVG files
    ├── fonts/        # fonts.pdf + font token helper files
    ├── colors/       # colorPallet.pdf + extracted palette css/json
    ├── reference/    # demo.mp4
    └── raw/          # original PDFs and original SVG zip
```

## Important

- Use local paths like `/assets/svg/chart-pie.svg`.
- Do not load from Google Drive at runtime.
- Do not use external icon libraries or animation libraries.
- The actual font files were not included in the upload; only `fonts.pdf` was provided.
- Palette files have been created from `colorPallet.pdf`: `color-palette.css` and `color-palette.json`.

## Suggested imports in your app CSS

```css
@import url('/assets/colors/color-palette.css');
@import url('/assets/fonts/font-tokens.css');
```

## SVG files included

- arrow-path.svg
- arrow-trending-up.svg
- chart-pie.svg
- chevron-down.svg
- chevron-left.svg
- chevron-right.svg
- chevron-up-solid.svg
- chevron-up.svg
- cog-8-tooth.svg
- cube-16-solid.svg
- link-solid.svg
- link.svg
- search.svg
- x-mark.svg

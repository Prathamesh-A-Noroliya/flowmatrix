import { createElement } from 'react';

const assetBase = `${import.meta.env.BASE_URL || '/'}assets/svg/`;

export const AssetMap = {
  arrowPath: `${assetBase}arrow-path.svg`,
  arrowTrendingUp: `${assetBase}arrow-trending-up.svg`,
  automation: `${assetBase}cog-8-tooth.svg`,
  chartPie: `${assetBase}chart-pie.svg`,
  analytics: `${assetBase}chart-pie.svg`,
  chevronDown: `${assetBase}chevron-down.svg`,
  chevronLeft: `${assetBase}chevron-left.svg`,
  chevronRight: `${assetBase}chevron-right.svg`,
  chevronUpSolid: `${assetBase}chevron-up-solid.svg`,
  chevronUp: `${assetBase}chevron-up.svg`,
  cog8Tooth: `${assetBase}cog-8-tooth.svg`,
  workflow: `${assetBase}cog-8-tooth.svg`,
  cube16Solid: `${assetBase}cube-16-solid.svg`,
  cube: `${assetBase}cube-16-solid.svg`,
  linkSolid: `${assetBase}link-solid.svg`,
  link: `${assetBase}link.svg`,
  search: `${assetBase}search.svg`,
  xMark: `${assetBase}x-mark.svg`,
};

export const SvgIcon = ({ name, className = 'w-6 h-6', alt = '' }) =>
  AssetMap[name]
    ? createElement('img', {
        src: AssetMap[name],
        alt,
        className: `inline-block object-contain align-middle ${className}`,
        loading: 'lazy',
        decoding: 'async',
        'aria-hidden': alt ? 'false' : 'true',
        role: alt ? 'img' : 'presentation',
      })
    : null;
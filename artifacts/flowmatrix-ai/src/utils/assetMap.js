import { createElement } from 'react';

export const AssetMap = {
  arrowPath: '/assets/svg/arrow-path.svg',
  arrowTrendingUp: '/assets/svg/arrow-trending-up.svg',
  automation: '/assets/svg/cog-8-tooth.svg',
  chartPie: '/assets/svg/chart-pie.svg',
  analytics: '/assets/svg/chart-pie.svg',
  chevronDown: '/assets/svg/chevron-down.svg',
  chevronLeft: '/assets/svg/chevron-left.svg',
  chevronRight: '/assets/svg/chevron-right.svg',
  chevronUpSolid: '/assets/svg/chevron-up-solid.svg',
  chevronUp: '/assets/svg/chevron-up.svg',
  cog8Tooth: '/assets/svg/cog-8-tooth.svg',
  workflow: '/assets/svg/cog-8-tooth.svg',
  cube16Solid: '/assets/svg/cube-16-solid.svg',
  cube: '/assets/svg/cube-16-solid.svg',
  linkSolid: '/assets/svg/link-solid.svg',
  link: '/assets/svg/link.svg',
  search: '/assets/svg/search.svg',
  xMark: '/assets/svg/x-mark.svg',
};

export const SvgIcon = ({ name, className = 'w-6 h-6', alt = '' }) =>
  createElement('span', {
    className: `inline-block ${className}`,
    style: {
      maskImage: `url(${AssetMap[name]})`,
      WebkitMaskImage: `url(${AssetMap[name]})`,
      maskSize: 'contain',
      WebkitMaskSize: 'contain',
      maskRepeat: 'no-repeat',
      WebkitMaskRepeat: 'no-repeat',
      maskPosition: 'center',
      WebkitMaskPosition: 'center',
      backgroundColor: 'currentColor',
    },
    'aria-label': alt || undefined,
    'aria-hidden': alt ? 'false' : 'true',
    role: alt ? 'img' : 'presentation',
  });
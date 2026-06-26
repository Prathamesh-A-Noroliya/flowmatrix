import React from 'react';
import { SvgIcon } from '../utils/assetMap';

export default function SecurityStrip() {
  const items = [
    ['Local asset compliance', 'cube16Solid'],
    ['Native CSS motion', 'arrowPath'],
    ['Semantic DOM', 'linkSolid'],
    ['Pricing isolation', 'chartPie'],
    ['Responsive context lock', 'search'],
  ];

  return (
    <section className="border-y border-[rgba(217,232,226,0.05)] bg-[var(--surface-dark)] py-8">
      <div className="section-shell grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {items.map(([label, icon]) => (
          <div key={label} className="flex items-center gap-3 rounded-2xl border border-[rgba(217,232,226,0.08)] bg-[rgba(241,246,244,0.04)] px-4 py-3 text-sm font-mono uppercase tracking-[0.22em] text-[var(--panel-light)]">
            <SvgIcon name={icon} className="h-5 w-5 text-[var(--accent-primary)]" />
            <span className="leading-snug">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
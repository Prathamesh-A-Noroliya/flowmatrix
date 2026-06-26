import React from 'react';
import { SvgIcon } from '../utils/assetMap';

export default function SecurityStrip() {
  return (
    <section className="py-8 bg-[var(--surface-dark)] border-y border-[rgba(217,232,226,0.05)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 text-sm font-mono text-[var(--panel-light)] uppercase tracking-wider">
        <div className="flex items-center gap-3">
          <SvgIcon name="cube16Solid" className="w-5 h-5 text-[var(--accent-primary)]" />
          SOC 2 Type II Certified
        </div>
        <div className="flex items-center gap-3">
          <SvgIcon name="linkSolid" className="w-5 h-5 text-[var(--accent-primary)]" />
          End-to-End Encryption
        </div>
        <div className="flex items-center gap-3">
          <SvgIcon name="search" className="w-5 h-5 text-[var(--accent-primary)]" />
          GDPR Compliant
        </div>
      </div>
    </section>
  );
}
import React from 'react';
import { SvgIcon } from '../utils/assetMap';

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute left-1/2 top-1/2 -z-10 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-primary)]/4 blur-[110px]" />

      <div className="section-shell text-center">
        <h2 className="text-4xl font-bold md:text-6xl">Ready to regain <span className="text-gradient">control?</span></h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--panel-light)] md:text-xl">
          Join teams that prefer a serious operations interface over a generic marketing page.
        </p>

        <div className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
          {['Fast to ship', 'Matrix pricing', 'No banned libs'].map((item) => (
            <div key={item} className="chip-pill justify-center bg-[rgba(241,246,244,0.04)] text-[var(--panel-light)]">{item}</div>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a href="#pricing" className="btn-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-8 py-4 text-lg focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)]">
            Start Your Free Trial
            <SvgIcon name="chevronRight" className="h-5 w-5 text-[var(--bg-dark)]" />
          </a>
          <button className="btn-secondary inline-flex min-h-12 items-center justify-center rounded-md px-8 py-4 text-lg focus-visible:ring-2 focus-visible:ring-[var(--panel-light)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)]">
            Talk to Engineering
          </button>
        </div>
      </div>
    </section>
  );
}
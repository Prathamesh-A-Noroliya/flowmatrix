import React from 'react';
import { SvgIcon } from '../utils/assetMap';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-10 md:pt-28 md:pb-12">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[var(--accent-primary)]/8 blur-[140px]" />
        <div className="absolute right-[-10%] top-16 h-[420px] w-[420px] rounded-full bg-[var(--accent-secondary)]/10 blur-[120px]" />
      </div>

      <div className="section-shell relative z-10 text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[rgba(217,232,226,0.14)] bg-[rgba(17,76,90,0.3)] px-3 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.18)] animate-fade-in">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-primary)] opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]" />
          </span>
          <span className="font-mono text-[0.72rem] uppercase tracking-[0.28em] text-[var(--panel-light)]">
            FlowMatrix Nexus v2.8 · Live
          </span>
        </div>

        <h1 className="mx-auto mt-8 max-w-4xl text-balance text-5xl font-bold tracking-[-0.045em] md:text-7xl animate-slide-up" style={{ animationDelay: '80ms' }}>
          The Control Tower for
          <br className="hidden md:block" />
          <span className="text-gradient">Automated Data Teams</span>
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-balance text-lg leading-relaxed text-[var(--panel-light)] md:text-xl animate-slide-up" style={{ animationDelay: '140ms' }}>
          Connect scattered data, automate operational workflows, detect bottlenecks, and generate decision-ready reports from a single AI command center.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row animate-slide-up" style={{ animationDelay: '200ms' }}>
          <a href="#pricing" className="btn-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-8 py-4 text-base font-semibold md:text-lg focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)]">
            Start Building Free
            <SvgIcon name="chevronRight" className="h-5 w-5 text-[var(--bg-dark)]" />
          </a>
          <a href="#workflow" className="btn-secondary inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-8 py-4 text-base font-semibold md:text-lg focus-visible:ring-2 focus-visible:ring-[var(--panel-light)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)]">
            <SvgIcon name="cube16Solid" className="h-5 w-5" />
            Explore Platform
          </a>
        </div>

        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 animate-fade-in" style={{ animationDelay: '260ms' }}>
          {['Matrix pricing', 'Local assets', 'Native motion', 'Semantic DOM'].map((item) => (
            <div key={item} className="chip-pill justify-center bg-[rgba(241,246,244,0.04)] text-[var(--panel-light)]">
              {item}
            </div>
          ))}
        </div>

        <div className="glass-panel mx-auto mt-8 max-w-5xl rounded-[1.5rem] border-[rgba(217,232,226,0.12)] px-4 py-4 shadow-[0_18px_70px_rgba(0,0,0,0.24)] md:px-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['24ms', 'Route latency'],
              ['99.9%', 'Uptime target'],
              ['8', 'Live connectors'],
              ['320px', 'Mobile ready'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-[rgba(217,232,226,0.08)] bg-[rgba(17,76,90,0.35)] px-4 py-3 text-left">
                <div className="font-mono text-2xl font-bold text-[var(--text-light)]">{value}</div>
                <div className="mt-1 text-[0.72rem] uppercase tracking-[0.26em] text-[var(--panel-light)]">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
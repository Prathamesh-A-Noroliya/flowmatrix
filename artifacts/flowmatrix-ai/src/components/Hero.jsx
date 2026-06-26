import React from 'react';
import { SvgIcon } from '../utils/assetMap';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background visual elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--surface-dark)] opacity-30 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[var(--accent-primary)] opacity-[0.05] rounded-full blur-[100px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(217,232,226,0.15)] bg-[rgba(17,76,90,0.3)] mb-8 animate-fade-in">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-primary)]"></span>
          </span>
          <span className="text-xs font-mono text-[var(--panel-light)] uppercase tracking-wider">FlowMatrix Engine v2.0 Live</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 animate-slide-up" style={{ animationDelay: '100ms' }}>
          The Control Tower for <br className="hidden md:block" />
          <span className="text-gradient">Automated Data Teams</span>
        </h1>
        
        <p className="mt-4 text-lg md:text-xl text-[var(--panel-light)] max-w-3xl mx-auto mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: '200ms' }}>
          Connect scattered data, automate workflows, monitor health, detect bottlenecks, and generate decision-ready reports from a single, unified command center.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 animate-slide-up" style={{ animationDelay: '300ms' }}>
          <a href="#pricing" className="btn-primary w-full sm:w-auto px-8 py-4 rounded-md text-lg flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)]">
            Start Building Free
            <SvgIcon name="chevronRight" className="w-5 h-5 text-[var(--bg-dark)]" />
          </a>
          <a href="#workflow" className="btn-secondary w-full sm:w-auto px-8 py-4 rounded-md text-lg flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--panel-light)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)]">
            <SvgIcon name="cube16Solid" className="w-5 h-5" />
            Explore Platform
          </a>
        </div>
      </div>
    </section>
  );
}
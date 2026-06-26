import React from 'react';
import { SvgIcon } from '../utils/assetMap';

export default function FinalCTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--accent-primary)] opacity-[0.03] rounded-full blur-[100px] pointer-events-none -z-10"></div>
      
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to regain <span className="text-gradient">control?</span></h2>
        <p className="text-xl text-[var(--panel-light)] mb-10 max-w-2xl mx-auto">
          Join hundreds of data teams optimizing their pipelines and generating insights in real-time with FlowMatrix AI.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="#pricing" className="btn-primary px-8 py-4 rounded-md text-lg flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)]">
            Start Your Free Trial
            <SvgIcon name="chevronRight" className="w-5 h-5 text-[var(--bg-dark)]" />
          </a>
          <button className="btn-secondary px-8 py-4 rounded-md text-lg flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--panel-light)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)]">
            Talk to Engineering
          </button>
        </div>
      </div>
    </section>
  );
}
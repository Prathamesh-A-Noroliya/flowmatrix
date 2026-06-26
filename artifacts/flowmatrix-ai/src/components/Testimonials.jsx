import React from 'react';
import { testimonials } from '../data/testimonials';
import { SvgIcon } from '../utils/assetMap';

export default function Testimonials() {
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold">Trusted by the <span className="text-gradient">Best</span></h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((test) => (
          <div key={test.id} className="glass-panel p-8 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="text-[var(--accent-secondary)] flex gap-1 mb-6" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>
                    <SvgIcon name="cube16Solid" className="w-4 h-4" />
                  </span>
                ))}
              </div>
              <p className="text-[var(--text-light)] text-lg mb-8 italic">"{test.quote}"</p>
            </div>
            <div>
              <div className="font-mono font-bold">{test.name}</div>
              <div className="text-[var(--panel-light)] text-sm">{test.role}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
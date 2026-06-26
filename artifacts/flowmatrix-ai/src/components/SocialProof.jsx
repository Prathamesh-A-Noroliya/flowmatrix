import React from 'react';

export default function SocialProof() {
  return (
    <section className="py-12 border-y border-[rgba(217,232,226,0.05)] bg-[rgba(17,76,90,0.1)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-sm font-mono text-[var(--panel-light)] uppercase tracking-widest mb-8">
          Trusted by Data Teams Worldwide
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="text-xl font-bold font-mono text-[var(--text-light)]">Acme Corp</div>
          <div className="text-xl font-bold font-mono text-[var(--text-light)]">Quantum Data</div>
          <div className="text-xl font-bold font-mono text-[var(--text-light)]">Nexus Systems</div>
          <div className="text-xl font-bold font-mono text-[var(--text-light)]">Stellar Networks</div>
          <div className="text-xl font-bold font-mono text-[var(--text-light)]">NovaFlow</div>
        </div>
      </div>
    </section>
  );
}
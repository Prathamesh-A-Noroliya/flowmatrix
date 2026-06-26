import React, { useState } from 'react';
import { SvgIcon } from '../utils/assetMap';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b-0 border-opacity-20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" tabIndex={0} role="button" aria-label="Go to homepage">
            <div className="text-[var(--accent-primary)]">
              <SvgIcon name="cube16Solid" className="w-8 h-8" />
            </div>
            <span className="font-mono font-bold text-xl tracking-tight text-[var(--text-light)]">
              FlowMatrix<span className="text-[var(--accent-primary)]">.ai</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            <a href="#features" className="text-sm font-medium text-[var(--panel-light)] hover:text-[var(--text-light)] transition-colors focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Platform</a>
            <a href="#workflow" className="text-sm font-medium text-[var(--panel-light)] hover:text-[var(--text-light)] transition-colors focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Solutions</a>
            <a href="#pricing" className="text-sm font-medium text-[var(--panel-light)] hover:text-[var(--text-light)] transition-colors focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Pricing</a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#login" className="text-sm font-medium text-[var(--panel-light)] hover:text-[var(--text-light)] transition-colors focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Sign in</a>
            <a href="#pricing" className="btn-primary px-5 py-2.5 rounded-md text-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)]">
              Start free trial
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[var(--panel-light)] hover:text-[var(--text-light)] focus:outline-none p-2 rounded-md focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle navigation menu"
            >
              <SvgIcon name={isMobileMenuOpen ? "xMark" : "chevronDown"} className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden glass-panel border-t border-[rgba(217,232,226,0.1)] animate-fade-in-down absolute w-full left-0">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            <a href="#features" className="block px-3 py-2 rounded-md text-base font-medium text-[var(--panel-light)] hover:text-[var(--text-light)] hover:bg-[rgba(17,76,90,0.5)] focus-visible:outline-none focus-visible:bg-[rgba(17,76,90,0.5)]" onClick={() => setIsMobileMenuOpen(false)}>Platform</a>
            <a href="#workflow" className="block px-3 py-2 rounded-md text-base font-medium text-[var(--panel-light)] hover:text-[var(--text-light)] hover:bg-[rgba(17,76,90,0.5)] focus-visible:outline-none focus-visible:bg-[rgba(17,76,90,0.5)]" onClick={() => setIsMobileMenuOpen(false)}>Solutions</a>
            <a href="#pricing" className="block px-3 py-2 rounded-md text-base font-medium text-[var(--panel-light)] hover:text-[var(--text-light)] hover:bg-[rgba(17,76,90,0.5)] focus-visible:outline-none focus-visible:bg-[rgba(17,76,90,0.5)]" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
            <a href="#login" className="block px-3 py-2 rounded-md text-base font-medium text-[var(--panel-light)] hover:text-[var(--text-light)] hover:bg-[rgba(17,76,90,0.5)] focus-visible:outline-none focus-visible:bg-[rgba(17,76,90,0.5)]" onClick={() => setIsMobileMenuOpen(false)}>Sign in</a>
            <div className="pt-4 px-3">
              <a href="#pricing" className="w-full text-center block btn-primary px-5 py-3 rounded-md text-base font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)]" onClick={() => setIsMobileMenuOpen(false)}>
                Start free trial
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
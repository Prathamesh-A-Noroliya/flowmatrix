import React from 'react';
import { SvgIcon } from '../utils/assetMap';

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(217,232,226,0.1)] bg-[var(--bg-dark)] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="text-[var(--accent-primary)]">
                <SvgIcon name="cube16Solid" className="w-6 h-6" />
              </div>
              <span className="font-mono font-bold text-lg tracking-tight text-[var(--text-light)]">
                FlowMatrix<span className="text-[var(--accent-primary)]">.ai</span>
              </span>
            </div>
            <p className="text-[var(--panel-light)] text-sm">
              The control tower for automated data teams. Connect, monitor, and scale without the chaos.
            </p>
          </div>
          
          <div>
            <h3 className="font-mono font-bold text-[var(--text-light)] mb-4">Platform</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-[var(--panel-light)] hover:text-[var(--text-light)] text-sm transition-colors focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Data Orchestration</a></li>
              <li><a href="#" className="text-[var(--panel-light)] hover:text-[var(--text-light)] text-sm transition-colors focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Workflow Automation</a></li>
              <li><a href="#" className="text-[var(--panel-light)] hover:text-[var(--text-light)] text-sm transition-colors focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Health Monitoring</a></li>
              <li><a href="#" className="text-[var(--panel-light)] hover:text-[var(--text-light)] text-sm transition-colors focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Decision Reports</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-mono font-bold text-[var(--text-light)] mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-[var(--panel-light)] hover:text-[var(--text-light)] text-sm transition-colors focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">About Us</a></li>
              <li><a href="#" className="text-[var(--panel-light)] hover:text-[var(--text-light)] text-sm transition-colors focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Careers</a></li>
              <li><a href="#" className="text-[var(--panel-light)] hover:text-[var(--text-light)] text-sm transition-colors focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Blog</a></li>
              <li><a href="#" className="text-[var(--panel-light)] hover:text-[var(--text-light)] text-sm transition-colors focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-mono font-bold text-[var(--text-light)] mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-[var(--panel-light)] hover:text-[var(--text-light)] text-sm transition-colors focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Privacy Policy</a></li>
              <li><a href="#" className="text-[var(--panel-light)] hover:text-[var(--text-light)] text-sm transition-colors focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Terms of Service</a></li>
              <li><a href="#" className="text-[var(--panel-light)] hover:text-[var(--text-light)] text-sm transition-colors focus-visible:outline-none focus-visible:text-[var(--accent-primary)]">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[rgba(217,232,226,0.1)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[var(--panel-light)] text-xs font-mono">
            &copy; {new Date().getFullYear()} FlowMatrix AI. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-[var(--panel-light)] hover:text-[var(--text-light)] focus-visible:outline-none focus-visible:text-[var(--accent-primary)]" aria-label="Twitter">
              <SvgIcon name="linkSolid" className="w-5 h-5" />
            </a>
            <a href="#" className="text-[var(--panel-light)] hover:text-[var(--text-light)] focus-visible:outline-none focus-visible:text-[var(--accent-primary)]" aria-label="LinkedIn">
              <SvgIcon name="cube16Solid" className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
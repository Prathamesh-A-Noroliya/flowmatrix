import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WorkflowPreview from './components/WorkflowPreview';
import SocialProof from './components/SocialProof';
import FeatureBentoAccordion from './components/FeatureBentoAccordion';
import PricingEngine from './components/PricingEngine';
import Testimonials from './components/Testimonials';
import SecurityStrip from './components/SecurityStrip';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="antialiased min-h-screen text-[var(--text-light)] flex flex-col selection:bg-[var(--accent-primary)] selection:text-[var(--bg-dark)]">
      <Header />
      <main className="flex-1">
        <Hero />
        <WorkflowPreview />
        <SocialProof />
        <FeatureBentoAccordion />
        <PricingEngine />
        <Testimonials />
        <SecurityStrip />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
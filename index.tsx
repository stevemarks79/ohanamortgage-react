import React from 'react';
import { createRoot } from 'react-dom/client';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProcessSection from './components/ProcessSection';
import MortgageCalculator from './components/MortgageCalculator';
import TeamSection from './components/TeamSection';
import ReviewsSection from './components/ReviewsSection';
import FAQSection from './components/FAQSection';
import KnowledgeBase from './components/KnowledgeBase';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="min-h-screen bg-ohana-dark text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <ProcessSection />
        <MortgageCalculator />
        <TeamSection />
        <ReviewsSection />
        <FAQSection />
        <KnowledgeBase />
      </main>
      <Footer />
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import BentoGrid from './components/BentoGrid';
import Playground from './components/Playground';
import Curriculum from './components/Curriculum';
import Comparison from './components/Comparison';
import Testimonials from './components/Testimonials';
import Instructor from './components/Instructor';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app-root">
      {/* 1. Header Sticky Navigation */}
      <Navbar />

      {/* 2. Hero Section + Concurrency Visualizer */}
      <Hero />

      {/* 3. Tech Stack Infinite Marquee & Quantitative Metrics */}
      <TechMarquee />

      {/* 4. Why Go? Bento Grid Features */}
      <BentoGrid />

      {/* 5. Live Code Terminal Playground */}
      <Playground />

      {/* 6. Expanding Syllabus & Projects Timeline */}
      <Curriculum />

      {/* 7. Comparison Matrix vs Traditional Alternatives */}
      <Comparison />

      {/* 8. Verified Software Engineers Reviews */}
      <Testimonials />

      {/* 9. Expert Architects Team bios */}
      <Instructor />

      {/* 10. Tiered Pricing Cards with billing intervals */}
      <Pricing />

      {/* 11. Custom FAQ accordion */}
      <FAQ />

      {/* 12. Bottom Banner & Countdown footer */}
      <Footer />
    </div>
  );
}

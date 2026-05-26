/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StartSection } from './components/StartSection';
import { FeaturesChess } from './components/FeaturesChess';
import { FeaturesGrid } from './components/FeaturesGrid';
import { Stats } from './components/Stats';
import { Testimonials } from './components/Testimonials';
import { CtaFooter } from './components/CtaFooter';
import { ChatWidget } from './components/ChatWidget';

export default function App() {
  return (
    <div className="bg-black min-h-screen selection:bg-white/20">
      <div className="z-10 relative">
        <Navbar />
        <Hero />
        <div className="bg-black relative">
          <StartSection />
          <FeaturesChess />
          <FeaturesGrid />
          <Stats />
          <Testimonials />
          <CtaFooter />
        </div>
      </div>
      <ChatWidget />
    </div>
  );
}


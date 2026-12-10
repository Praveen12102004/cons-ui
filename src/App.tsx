import React, { useState } from 'react';
import { Header } from './components/Header/Header.tsx';
import { Footer } from './components/Footer/Footer.tsx';
import { Home } from './pages/Home/Home.tsx';
import { About } from './pages/About/About.tsx';
import { Services } from './pages/Services/Services.tsx';
import { Projects } from './pages/Projects/Projects.tsx';
import { Pricing } from './pages/Pricing/Pricing.tsx';
import { Areas } from './pages/Areas/Areas.tsx';
import { Contact } from './pages/Contact/Contact.tsx';
import { useScrollProgress, useScrollRevealObserver } from './utils/scrollAnimation';

export const App: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<string>('Standard Build');
  const scrollProgress = useScrollProgress();
  useScrollRevealObserver();

  return (
    <div className="app-shell">
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-fill"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <Header />

      <main>
        <Home scrollProgress={scrollProgress} />
        <About />
        <Services />
        <Projects />
        <Pricing selectedPlan={selectedPlan} onSelectPlan={setSelectedPlan} />
        <Areas />
        <Contact selectedPlan={selectedPlan} />
      </main>

      <Footer />
    </div>
  );
};

export default App;

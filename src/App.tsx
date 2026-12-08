import { useState } from 'react';
import { ApartmentSection } from './components/ApartmentSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { RequestSection } from './components/RequestSection';
import { SewingSection } from './components/SewingSection';
import { JobOptionId } from './data/services';

export default function App() {
  const [selectedJob, setSelectedJob] = useState<JobOptionId>('Dobladillo de pantalón y falda');
  const [focusTrigger, setFocusTrigger] = useState(0);

  const handleSelectJobAndScroll = (job?: JobOptionId) => {
    if (job) {
      setSelectedJob(job);
    }
    setFocusTrigger((prev) => prev + 1);
    const target = document.getElementById('request-form');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-light-surface overflow-x-hidden">
      {/* Fold-crossing pastel wash layer */}
      <div className="bg-gradient-to-b from-wash-blush via-wash-butter to-light-surface pb-gutter-xl md:pb-section">
        <Header />
        <Hero onRequestClick={() => handleSelectJobAndScroll()} />
      </div>

      <main>
        <SewingSection onSelectJob={(job) => handleSelectJobAndScroll(job)} />
        <ApartmentSection onSelectJob={(job) => handleSelectJobAndScroll(job)} />
        <RequestSection
          selectedJob={selectedJob}
          onSelectJob={setSelectedJob}
          focusTrigger={focusTrigger}
        />
      </main>

      <Footer />
    </div>
  );
}

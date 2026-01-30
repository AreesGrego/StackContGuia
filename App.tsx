import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import GuideViewer from './components/GuideViewer';
import WelcomeHero from './components/WelcomeHero';
import Footer from './components/Footer';
import { GUIDES } from './constants';

const App: React.FC = () => {
  // Estado inicial null para começar na tela "Home" (Stack Cont)
  const [activeGuideId, setActiveGuideId] = useState<string | null>(null);

  const activeGuide = activeGuideId ? GUIDES.find(g => g.id === activeGuideId) : null;

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-[#0f0518] selection:bg-accent-500 selection:text-white relative">
      {/* Premium Background Atmosphere - Darker Version */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Deep Purple Orb */}
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-primary-900/20 rounded-full blur-[120px] animate-blob"></div>
        {/* Vibrant Orange Orb */}
        <div className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] bg-accent-600/10 rounded-full blur-[120px] animate-blob" style={{ animationDelay: '2s' }}></div>
        {/* Bottom Accent */}
        <div className="absolute bottom-[-10%] left-[20%] w-[40vw] h-[40vw] bg-primary-800/20 rounded-full blur-[100px] animate-blob" style={{ animationDelay: '4s' }}></div>
        
        {/* Noise Texture Overlay for Texture */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-grow w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
            
            {/* Sidebar Navigation - Sticky */}
            <Sidebar 
               guides={GUIDES} 
               activeGuideId={activeGuideId} 
               onSelectGuide={setActiveGuideId} 
             />

            {/* Main Content Area */}
            <section className="flex-1 min-w-0 w-full">
              {activeGuide ? (
                <GuideViewer guide={activeGuide} />
              ) : (
                <WelcomeHero />
              )}
            </section>
            
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default App;
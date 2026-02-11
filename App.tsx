
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Artwork from './components/Artwork';
import Features from './components/Features';
import Team from './components/Team';
import FAQ from './components/FAQ';

const App: React.FC = () => {
  // Simple scroll reveal observer
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => {
      el.classList.add('transition-all', 'duration-1000', 'ease-out', 'opacity-0', 'translate-y-10');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 blur-[120px] rounded-full z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#c1ff00]/5 blur-[120px] rounded-full z-0"></div>
      
      {/* Grainy Texture Overlay */}
      <div className="fixed inset-0 bg-grain opacity-[0.03] pointer-events-none z-50"></div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Artwork />
          <Features />
          <Team />
          <FAQ />
        </main>
        
        <footer className="py-12 px-6 border-t border-white/5 text-center text-gray-500 text-sm">
          <div className="mb-6 flex justify-center space-x-8">
            <a href="#" className="hover:text-[#c1ff00] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#c1ff00] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#c1ff00] transition-colors">Cookie Policy</a>
          </div>
          <p>&copy; 2024 NOTEN STUDIOS. ALL RIGHTS RESERVED. BORN ON MINTED.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;

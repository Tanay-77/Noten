
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      {/* Floating 3D elements (Simulated with icons/shapes) */}
      <div className="absolute top-20 right-[15%] w-24 h-24 bg-gradient-to-br from-[#c1ff00] to-yellow-300 rounded-xl rotate-12 opacity-20 blur-sm animate-[spin_10s_linear_infinite]"></div>
      <div className="absolute bottom-20 left-[10%] w-32 h-32 border-2 border-purple-500/30 rounded-full opacity-30 animate-pulse"></div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="text-[#c1ff00] font-bold tracking-[0.4em] uppercase text-sm mb-6 reveal">
          What is Noten
        </div>

        <h2 className="text-4xl md:text-7xl font-bold font-display uppercase leading-tight mb-8 reveal">
          Beyond <span className="inline-block px-4 py-1 border-2 border-[#c1ff00] rounded-full text-[#c1ff00] mx-2 -rotate-2">👾 Possession</span> Into Identity
          <span className="inline-block mx-4 animate-bounce">🪙</span> Mint The <span className="text-purple-500">Future</span> of Digital
          <span className="inline-block px-4 py-1 bg-white/5 rounded-2xl border border-white/10 mx-2 scale-110">💀 Fashion</span> With Noten
        </h2>

        <p className="text-gray-400 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed reveal delay-200">
          We combine streetwear heritage with the limitless possibilities of the metaverse.
          Each piece is a digital artifact of a culture that refuses to be static.
        </p>

        {/* Abstract Cubes Grid */}

      </div>
    </section>
  );
};

export default About;

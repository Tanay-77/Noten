
import React from 'react';
import { Play, ChevronRight, Share2, Globe } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 px-6 min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Background Rings - Keeping existing animations but adjusting opacity */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full animate-pulse pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/[0.03] rounded-full animate-[spin_60s_linear_infinite] pointer-events-none"></div>

      {/* BORN ON - Upper Center-Right Header */}
      <div className="absolute top-20 md:top-24 left-1/2 -translate-x-1/2 z-[15] flex items-center pointer-events-none">
        <div className="flex items-center gap-2 ml-[20%] md:ml-[25%]">
          <div className="hidden md:flex items-center gap-1.5 opacity-60">
            <div className="w-1.5 h-1.5 rounded-full bg-white/70"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/70"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/70"></div>
          </div>
          <h2 className="text-sm md:text-lg lg:text-xl font-bold tracking-[0.25em] text-white whitespace-nowrap">
            BORN ON
          </h2>
          <span className="text-[#c1ff00] text-2xl md:text-3xl font-black leading-none">&ldquo;</span>
        </div>
      </div>

      {/* Left Side Text - MINTED WITH PURPOSE */}
      <div className="absolute top-[70%] left-4 md:left-6 lg:left-8 -translate-y-1/2 z-[25] hidden lg:block pointer-events-none">
        <p className="text-[7px] lg:text-[8px] xl:text-[9px] font-bold text-gray-500/40 leading-[2.2] tracking-[0.15em] uppercase text-right">
          MINTED WITH<br />
          PURPOSE BORN THROUGH<br />
          MANIFOLD'S CREATIVE<br />
          POWER
        </p>
      </div>

      {/* Bottom Text - STREETWEAR VIBES */}
      <div className="absolute bottom-25 left-6 md:left-12 lg:left-16 z-[15] pointer-events-none">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-[2px] w-10 bg-[#c1ff00]"></div>
        </div>
        <p className="text-[9px] md:text-xs lg:text-sm font-bold text-gray-400 tracking-[0.25em] uppercase">
          STREETWEAR VIBES INTO WEB3 CULTURE
        </p>
      </div>

      {/* Main Content Container */}
      <div className="relative w-full max-w-7xl mx-auto h-[80vh] flex flex-col items-center justify-center">

        {/* HUGE BACKGROUND TEXT */}
        <div className="absolute top-1 left-1/2 -translate-x-1/2 -translate-y-1 w-full text-center z-0 pointer-events-none select-none">
          <div className="relative">
            <h1 className="text-[25vw] leading-[0.8] font-black tracking-tighter text-white font-display uppercase" style={{ color: 'rgba(255,255,255,0.85)' }}>
              MINTED
            </h1>
          </div>
        </div>

        {/* CHARACTER CENTERPIECE */}
        <div className="relative z-[10] flex items-center justify-center mt-0 md:-mt-[5vh]">
          <div className="relative  h-[50vh] md:h-[85vh] aspect-square flex items-center justify-center">
            <img
              src="/hero1.png"
              alt="MINTED Hero Character"
              className="w-full h-full -bottom-20 object-contain drop-shadow-[0_0_80px_rgba(193,255,0,0.15)]  relative z-[20]"
              style={{

                filter: 'contrast(1.1) brightness(1.1)'
              }}
            />

            {/* FLOATING ELEMENTS */}
            {/* ETH Coin - Top Left (Green tinted) */}
            <div className="absolute top-[8%] left-[-5%] md:left-[-12%] lg:left-[-15%] w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 animate-float-delayed z-[25]">
              <img src="/eth_coin.png" alt="ETH" className="w-full h-full object-contain" />
            </div>

            {/* BNB Coin - Middle Right */}
            <div className="absolute top-[30%] right-[0%] md:right-[-12%] lg:right-[-18%] w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 animate-float-reverse z-[3] opacity-80">
              <img src="/bnb_coin.png" alt="BNB" className="w-full h-full object-contain blur-[0.5px]" />
            </div>



            {/* Intro Video Card - Right Side */}
            <div className="absolute bottom-[12%] right-[-8%] md:right-[-15%] lg:right-[-20%] z-[25] hidden md:flex flex-col items-end group cursor-pointer">
              <div className="relative bg-[#0a0a0a] border-2 border-[#c1ff00] p-1 rounded-xl transform -skew-x-6 hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(193,255,0,0.2)]">
                <div className="relative w-48 h-28 bg-[#c1ff00]/10 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-start justify-center">
                    <img src="/hero1.png" className="w-[120%] max-w-none h-auto object-cover opacity-60 mix-blend-luminosity -mt-4 invert" alt="Video thumbnail" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#c1ff00] rounded-full flex items-center justify-center shadow-lg shadow-[#c1ff00]/50">
                      <Play size={14} className="ml-0.5 text-black fill-black" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-3 w-full justify-end px-2">
                <span className="text-gray-400 text-[10px] font-bold tracking-[0.2em] uppercase">Intro Video</span>
                <div className="h-[2px] w-16 bg-[#c1ff00] shadow-[0_0_10px_#c1ff00]"></div>
              </div>
            </div>

            {/* Join Now Badge - Bottom Left */}
            <div className="absolute bottom-[8%] left-[-5%] md:left-[-12%] lg:left-[-18%] z-[25] animate-spin-slow hidden lg:flex items-center justify-center">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full animate-[spin_10s_linear_infinite]" viewBox="0 0 100 100">
                  <path id="curve" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent" />
                  <text className="text-[11px] font-bold uppercase tracking-[0.15em] fill-[#c1ff00]">
                    <textPath href="#curve">
                      JOIN NOW • JOIN NOW • JOIN NOW •
                    </textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 m-auto w-16 h-16 bg-[#c1ff00] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(193,255,0,0.4)]">
                  <div className="text-black text-2xl font-black">✦</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer / Scroll Elements */}
      <div className="absolute bottom-10 left-6 right-6 flex justify-between items-end z-20 pointer-events-none">

        {/* Left Stats */}
        <div className="hidden md:block pointer-events-auto">
          <div className="flex flex-col gap-1 text-left">
            <div className="h-[2px] w-12 bg-[#c1ff00] mb-2"></div>
            <span className="text-[#c1ff00] font-mono text-xs">001</span>
            <div className="w-4 h-[2px] bg-white/20 my-1"></div>
            <div className="w-4 h-[2px] bg-white/20 my-1"></div>
            <div className="w-4 h-[2px] bg-white/20 my-1"></div>
          </div>
        </div>

        {/* Right Scroll */}
        <div className="flex items-center gap-4 text-right pointer-events-auto">
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-medium">Scroll Down</span>
          <div className="w-12 h-[2px] bg-gradient-to-l from-[#c1ff00] to-transparent"></div>
        </div>

      </div>

      {/* Global Style Injections for Float Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(-10deg); }
          50% { transform: translateY(-30px) rotate(5deg); }
        }
        @keyframes float-reverse {
            0%, 100% { transform: translateY(0px) rotate(10deg); }
            50% { transform: translateY(-15px) rotate(-5deg); }
        }
        @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 7s ease-in-out infinite; }
        .animate-float-reverse { animation: float-reverse 8s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
      `}</style>
    </section >
  );
};

export default Hero;

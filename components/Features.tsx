
import React from 'react';
import { Cloud, Globe } from 'lucide-react';

// Custom 3D Cube Icon to match the "Web3 Brand Engine" design
const CubeIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const features = [
  {
    title: 'TOKENIZE',
    desc: 'TURN ART AND IDEAS INTO BLOCKCHAIN TOKENS.',
    icon: <Cloud size={48} className="text-purple-400" />,
    gradient: 'from-purple-500/20 to-blue-500/20',
    layout: 'icon-top',
    // Bottom-left cut
    clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0 100%)'
  },
  {
    title: 'COLLABORATE',
    desc: 'LINK CREATORS, BRANDS, AND COMMUNITIES.',
    icon: <CubeIcon className="w-12 h-12 text-purple-500" />,
    gradient: 'from-fuchsia-500/20 to-purple-600/20',
    layout: 'icon-bottom',
    // Bottom-right cut
    clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0 100%)'
  },
  {
    title: 'EVOLVE',
    desc: 'ELEVATE YOUR PRESENCE IN THE WEB3 WORLD.',
    icon: <Globe size={48} className="text-[#c1ff00]" />,
    gradient: 'from-yellow-400/20 to-lime-400/20',
    layout: 'icon-top',
    // Bottom-left and Bottom-right cut (implied symmetries or just custom shape)
    // Let's go with Bottom-right cut to match the dynamic flow, or both? 
    // Image suggests soft corners but let's stick to a unique cut for Evolve to balance.
    // Actually, let's mirror Tokenize for symmetry or give it a unique one.
    // Let's try Top-Right and Bottom-Left? No, keeps it grounded.
    // Let's do Bottom-right like Collaborate but maybe larger? 
    // Let's do Bottom-left rounded, Bottom-right cut.
    clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0 100%)'
  }
];

const Features: React.FC = () => {
  return (
    <section className="relative py-24 px-6 bg-black overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-900/50 blur-[120px] rounded-full pointing-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#c1ff00]/20 blur-[120px] rounded-full pointing-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black font-display uppercase tracking-tight text-white mb-2">
            THE WEB3
          </h2>
          <h2 className="text-5xl md:text-7xl font-black font-display uppercase tracking-tight text-white">
            BRAND ENGINE
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <div key={feat.title} className="relative group h-[400px]">

              {/* Border/Shape Container */}
              <div
                className="absolute inset-0 bg-white/10 transition-all duration-500 group-hover:bg-white/20"
                style={{
                  clipPath: feat.clipPath,
                }}
              />

              {/* Inner Content Container (Slightly smaller to simulate border if needed, 
                  but for glassmorphism usually single layer is fine. 
                  We'll use the same clipPath for the background layer) 
              */}
              <div
                className={`
                  absolute h-full p-8 flex flex-col 
                  bg-black/40 backdrop-blur-sm
                  transition-all duration-500
                  ${feat.layout === 'icon-bottom' ? 'justify-between' : 'justify-end'}
                `}
                style={{
                  clipPath: feat.clipPath,
                  // Creating a 1px border effect by margin/sizing is complex with clip-path.
                  // Instead, we use the parent div as the border color (white/10) and this div as the bg.
                  // We inset this div by 1px.
                  top: '1px', left: '1px', right: '1px', bottom: '1px',
                  width: 'calc(100% - 2px)', height: 'calc(100% - 2px)'
                }}
              >
                {/* Hover Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon Top Layout */}
                  {feat.layout === 'icon-top' && (
                    <>
                      <div className="mb-auto transform group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-500">
                        <div className="p-3 bg-white/5 rounded-2xl w-fit backdrop-blur-md border border-white/10">
                          {feat.icon}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold font-display uppercase text-white mb-3 tracking-wide">
                          {feat.title}
                        </h3>
                        <p className="text-gray-400 text-sm font-medium leading-relaxed max-w-[80%] uppercase tracking-wider">
                          {feat.desc}
                        </p>
                      </div>
                    </>
                  )}

                  {/* Icon Bottom Layout */}
                  {feat.layout === 'icon-bottom' && (
                    <>
                      <div>
                        <h3 className="text-2xl font-bold font-display uppercase text-white mb-3 tracking-wide">
                          {feat.title}
                        </h3>
                        <p className="text-gray-400 text-sm font-medium leading-relaxed max-w-[80%] uppercase tracking-wider">
                          {feat.desc}
                        </p>
                      </div>
                      <div className="mt-auto transform group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-500">
                        <div className="p-3 bg-white/5 rounded-2xl w-fit backdrop-blur-md border border-white/10">
                          {feat.icon}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

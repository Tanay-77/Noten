import React from 'react';
import { Linkedin } from 'lucide-react';

// Custom X (Twitter) Icon
const XIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const team = [
  {
    name: 'SUHO',
    role: 'DIGITAL ARTIST',
    img: 'https://i.pinimg.com/736x/d6/c4/2e/d6c42efdf2446dd05a722c6e8c325297.jpg',
    color: 'bg-[#e0ff00]', // Neon Yellow
    rotation: 'rotate-[-2deg]'
  },
  {
    name: 'YUBICO',
    role: 'LEAD ARCHITECT',
    img: 'https://i.pinimg.com/736x/98/a9/c0/98a9c07f767ad219ee1885892d0865c2.jpg',
    color: 'bg-[#50ffbf]', // Neon Mint/Green
    rotation: 'rotate-[2deg]'
  },
  {
    name: 'BAZOS',
    role: 'NFT STRATEGIST',
    img: 'https://i.pinimg.com/736x/2f/71/4f/2f714f98dd8216d66e98414c0578a903.jpg',
    color: 'bg-[#e0ff00]',
    rotation: 'rotate-[-3deg]'
  },
  {
    name: 'ANDRE',
    role: 'COMMUNITY LEAD',
    img: 'https://i.pinimg.com/736x/90/ee/d5/90eed5d76d1bb85df2568f7a0361ee65.jpg',
    color: 'bg-[#50ffbf]',
    rotation: 'rotate-[1deg]'
  }
];

const Team: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <div className="text-[#c1ff00] font-bold tracking-[0.4em] uppercase text-sm mb-4">OUR TEAM</div>
          <h2 className="text-5xl md:text-7xl font-black font-display uppercase text-white leading-tight">
            MEET THE<br />SQUAD
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 px-4">
          {team.map((member, i) => (
            <div
              key={member.name}
              className={`group relative flex flex-col items-center transition-transform duration-500 hover:rotate-0 hover:scale-105 hover:z-10 ${member.rotation}`}
            >
              <div className="w-full relative rounded-3xl overflow-hidden aspect-[4/5] bg-neutral-900 shadow-2xl">

                {/* Colored Top Background with Curve */}
                <div
                  className={`absolute top-0 left-0 w-full h-[75%] ${member.color}`}
                  style={{
                    clipPath: 'ellipse(150% 100% at 50% 0%)' // Creates the concave curve at the bottom
                  }}
                />

                {/* Image */}
                <div className="absolute top-4 left-0 w-full h-[70%] flex items-center justify-center p-4">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Social Icons (Floating on the curve line) */}
                <div className="absolute top-[68%] left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
                  <a href="#" className="w-8 h-8 bg-black/40 backdrop-blur-md rounded-lg flex items-center justify-center text-white border border-white/20 hover:bg-black hover:scale-110 transition-all">
                    <XIcon className="w-3 h-3" />
                  </a>
                  <a href="#" className="w-8 h-8 bg-black/40 backdrop-blur-md rounded-lg flex items-center justify-center text-white border border-white/20 hover:bg-black hover:scale-110 transition-all">
                    <Linkedin size={14} />
                  </a>
                </div>

                {/* Detail Section (Bottom Black Area) */}
                <div className="absolute bottom-0 w-full h-[30%] bg-[#111] flex flex-col items-center justify-end pb-8 pt-6">
                  <h3 className="text-2xl font-black font-display uppercase text-white tracking-wider mb-1">
                    {member.name}
                  </h3>
                  <p className="text-gray-500 text-[10px] font-bold tracking-[0.2em] uppercase">
                    {member.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;

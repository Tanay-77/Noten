
import React from 'react';

const characters = [
  { id: 1, name: 'CYBER PUNK', vibe: 'STREET REBEL', color: 'bg-green-500/20', img: 'https://i.pinimg.com/736x/f4/c2/fe/f4c2fe0f23dc062a0e7db27e7a5adfe4.jpg' },
  { id: 2, name: 'NEON NOMAD', vibe: 'TECH EXPLORER', color: 'bg-yellow-500/20', img: 'https://i.pinimg.com/736x/c3/6e/ed/c36eed741fed20b9b96a4b498dce6752.jpg' },
  { id: 3, name: 'ZENITH ZERO', vibe: 'STREET SENSEI', color: 'bg-blue-500/20', img: 'https://i.pinimg.com/1200x/6a/ef/b6/6aefb679b6b8da5db345374a86a1ceca.jpg' },
  { id: 4, name: 'BLAZE CORE', vibe: 'DIGITAL DRIFTER', color: 'bg-red-500/20', img: 'https://i.pinimg.com/736x/5f/63/48/5f63484db4dd13b10503a903d5d80a65.jpg' },
];

const Artwork: React.FC = () => {
  return (
    <section id="artwork" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
          <div>
            <div className="text-[#c1ff00] font-bold tracking-[0.4em] uppercase text-sm mb-4">Character</div>
            <h2 className="text-5xl md:text-8xl font-black font-display uppercase leading-none reveal">Art Work</h2>
          </div>
          <button className="text-white font-bold uppercase tracking-widest border-b-2 border-[#c1ff00] pb-2 hover:text-[#c1ff00] transition-colors">
            View All Series
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {characters.map((char, i) => (
            <div
              key={char.id}
              className={`reveal group relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Character Image */}
              <img
                src={char.img}
                alt={char.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>

              {/* Hover Glow Background */}
              <div className={`absolute inset-0 ${char.color} opacity-0 group-hover:opacity-40 transition-opacity duration-500`}></div>

              <div className="absolute bottom-0 left-0 right-0 p-8 transform transition-transform duration-500">
                <div className="text-xs font-bold text-[#c1ff00] tracking-widest uppercase mb-1 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                  {char.vibe}
                </div>
                <h3 className="text-2xl font-black font-display uppercase text-white">
                  {char.name}
                </h3>

                <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Genesis Edition</div>
                  <div className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold uppercase">Minted</div>
                </div>
              </div>

              {/* Top Badge */}
              <div className="absolute top-6 right-6 w-10 h-10 bg-black/40 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                <div className="w-2 h-2 bg-[#c1ff00] rounded-full animate-ping"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Artwork;

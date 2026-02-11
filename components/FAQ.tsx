import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: "WHAT ARE NFTS AND HOW DO THEY WORK?",
    a: "NFTs (Non-Fungible Tokens) are unique digital assets stored on a blockchain. Unlike cryptocurrencies like Bitcoin, which are identical, each NFT is one-of-a-kind, representing ownership of specific digital items like fashion or art."
  },
  {
    q: "HOW CAN I PURCHASE ONE OF YOUR NFTS?",
    a: "I DON'T CREATE OR SELL NFTS. I'M CLAUDE, AN AI ASSISTANT MADE BY ANTHROPIC. I'M HERE TO HELP WITH QUESTIONS AND TASKS, BUT I DON'T HAVE ANY PRODUCTS TO SELL."
  },
  {
    q: "WHAT IS THE STORY BEHIND YOUR COLLECTION?",
    a: "NOTEN was born out of the intersection of high-end street culture and the digital frontier. Our collection explores the evolution of identity in a world where digital ownership is as real as physical."
  },
  {
    q: "WHAT ARE THE BENEFITS OF BEING A HOLDER?",
    a: "Holders get exclusive access to physical merch drops, digital wearables for the metaverse, early access to future collections, and voting rights on community-led design projects."
  },
  {
    q: "DO I OWN THE IP RIGHTS?",
    a: "Yes. When you purchase a NOTEN NFT, you gain full commercial rights to the artwork. You can use it for your brand, merch, or creative projects without restriction."
  },
  {
    q: "WHAT HAPPENS AFTER THE MINT?",
    a: "The mint is just the beginning. We have a roadmap that includes a community-governed treasury, exclusive IRL events in major fashion capitals, and collaborations with top-tier streetwear brands."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(1); // Default open second item to match image

  return (
    <section id="faq" className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-[1240px] mx-auto flex flex-col lg:flex-row items-start gap-16 lg:gap-24">

        {/* Left Side: Content & Accordion */}
        <div className="flex-1 w-full pt-8">
          <div className="flex items-center gap-4 mb-2">
            <div className="h-1 w-8 bg-[#c1ff00]" />
            <div className="text-white font-bold tracking-[0.2em] uppercase text-sm">Common Questions</div>
          </div>
          <h2 className="text-6xl md:text-8xl font-black font-display uppercase text-white mb-16 tracking-tight">
            THE FACTS
          </h2>

          <div className="flex flex-col gap-6">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="group w-full"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className={`
                    w-full p-6 flex items-center justify-between text-left rounded-2xl border transition-all duration-300
                    ${openIndex === i
                      ? 'bg-transparent border-[#c1ff00]/50 text-white'
                      : 'bg-[#111] border-white/5 text-gray-400 hover:border-white/20'
                    }
                  `}
                >
                  <span className={`text-xl font-bold font-display uppercase tracking-wide pr-8 ${openIndex === i ? 'text-white' : 'text-gray-400'}`}>
                    {faq.q}
                  </span>
                  <div className={`
                    flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center border transition-all duration-300
                    ${openIndex === i
                      ? 'bg-[#c1ff00] border-[#c1ff00] text-black rotate-0'
                      : 'bg-transparent border-white/20 text-[#c1ff00] rotate-0' // Plus icon usually rotates to become X or Minus, but here we swap icons
                    }
                  `}>
                    {openIndex === i ? <Minus size={20} strokeWidth={3} /> : <Plus size={20} strokeWidth={3} />}
                  </div>
                </button>

                <div
                  className={`
                    overflow-hidden transition-all duration-500 ease-out
                    ${openIndex === i ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}
                  `}
                >
                  <div className="p-6 pt-4 text-gray-400 font-mono text-sm leading-relaxed uppercase tracking-wider">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: 3D Character Image */}
        <div className="flex-1 w-full relative max-w-lg lg:max-w-xl mx-auto lg:mx-0 mt-8 lg:mt-0">
          {/* Lime Green Blob Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[90%] bg-[#c1ff00] rounded-[50%] blur-[0px] -z-10 transform rotate-[-5deg]" />

          {/* Image */}
          <div className="relative z-10">
            <img
              src="/faq.png"
              alt="3D Character"
              className="w-full h-auto object-contain drop-shadow-2xl"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default FAQ;

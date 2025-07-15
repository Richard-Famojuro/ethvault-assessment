"use client";
import { useWaitlistStore } from '@/store/waitlistStore';
import Link from 'next/link';
import { useState } from 'react';
import Waitlist from './Waitlist';

export const Hero = () => {
  const [hoveredCTA, setHoveredCTA] = useState<string | null>(null);
  const { togglewaitlist } = useWaitlistStore();

  return (
    <section className="relative w-full lg:px-5 px-4 pt-30">
      <Waitlist />
      {/* Circle 1 */}
      <div className="
        absolute rounded-full blur-[32px] md:block hidden
       bg-indigo-700/10
        md:w-[400px] md:h-[400px] md:left-[200px] md:top-[180px]
        xl:w-[600px] xl:h-[600px] xl:left-[420px] xl:top-[280px]"
         />

      {/* Circle 2 */}
      <div className="
        absolute rounded-full blur-lg md:block hidden
        bg-fuchsia-500/5 
        md:w-[400px] md:h-[400px] md:left-[300px] md:top-[100px]
        xl:w-[480px] xl:h-[480px] xl:left-[680px] xl:top-[180px]
      " />
      {/* Circle 3 */}
      <div className="
        absolute rounded-full blur-lg md:block hidden
        bg-amber-300/5 
        md:w-[200px] md:h-[200px] md:left-[150px] md:top-[280px]
        xl:w-[300px] xl:h-[300px] xl:right-[200px] xl:top-[400px]
      " />

      <div className="w-full mx-auto text-center relative z-5">
        <h1 className="xl:text-7xl xl:leading-20 tracking-[-2px] font-bold mb-6 md:text-5xl md:leading-14 text-4xl leading-12">
          <span>The next generation of</span>
          <br />
          <span className="bg-gradient-to-r from-[var(--primary)] from-5% via-[var(--magenta)] via-40% to-[var(--solar)] to-95% bg-clip-text text-transparent">
            DeFi lending
          </span>
        </h1>
        <p className="text-[var(--grey)] lg:text-xl md:text-lg text-base mx-auto lg:w-2/3 md:w-4/5 w-full mb-12">
          Defilords empower you with lending, borrowing without collateral, high yield investent and automated blockchain onboading, because we should all grow like the Top 1%.
        </p>
        <div className="flex items-center justify-center gap-6 md:flex-row flex-col max-sm:gap-4">
          <Link
            style={{
              background: hoveredCTA === 'hero1' ? 'linear-gradient(90deg, #4318D1 30%, #e671ac 95%)' : '#4318D1',
              transform: hoveredCTA === 'hero1' ? 'translateY(-2px)' : undefined
            }}
            onMouseEnter={() => setHoveredCTA('hero1')}
            onMouseLeave={() => setHoveredCTA(null)}
            href="/lend"
            target="_blank"
            rel="noopener noreferrer"
            className="md:px-8 md:py-3 px-3 py-3 md:w-auto w-full cursor-pointer group rounded-xl border border-[var(--background)] lg:text-lg text-base font-semibold transition-all duration-200 shadow-lg"
          >
            Launch App
          </Link>
          <button
            style={{
              borderColor: hoveredCTA === 'hero2' ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.15)',
              transform: hoveredCTA === 'hero2' ? 'translateY(-2px)' : undefined
            }}
            onMouseEnter={() => setHoveredCTA('hero2')}
            onMouseLeave={() => setHoveredCTA(null)}
            onClick={togglewaitlist}
            className="md:px-8 md:py-3 px-3 py-3 md:w-auto w-full cursor-pointer border group rounded-xl lg:text-lg text-sm font-semibold transition-all duration-200"
          >
            Join Waitlist
          </button>
        </div>
      </div>
    </section>
  );
};


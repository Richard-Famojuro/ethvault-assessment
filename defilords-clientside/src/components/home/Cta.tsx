import Link from "next/link";
import React from "react";

const CTA = () => {
  return (
    <section id="waitlist" className="relative full flex flex-col justify-center gap-16 mx-auto lg:px-5 px-4 pt-24">
      <div className="flex flex-col gap-6 text-center">
        <h2 className="lg:text-4xl md:text-3xl text-2xl font-bold">
          Ready to get started?
        </h2>
        <p className="text-[var(--grey)] lg:text-lg md:text-base text-sm leading-relaxed mx-auto">
            Join thousands of users already earning with DeFi Lords. Start your journey into the future of finance today.
        </p>
      </div>
  
        <div className="flex items-center justify-center gap-6 md:flex-row flex-col max-sm:gap-4">
          <Link  
            href="/lend"
            target="_blank"
            rel="noopener noreferrer" 
            className="md:px-8 md:py-3 px-3 py-3 md:w-auto w-full group rounded-xl border border-[var(--background)] lg:text-lg text-base font-semibold transition-all duration-200 shadow-lg hover:scale-105 leading-7 bg-gradient-to-r from-[var(--primary)] to-[var(--magenta)] hover:shadow-xl cursor-pointer">
            Launch App
          </Link>
          <Link href="#features" className="text-center md:px-8 md:py-3 px-3 py-3 md:w-auto w-full cursor-pointer border group rounded-xl lg:text-lg text-sm font-semibold transition-all duration-200   leading-7 text-[var(--solar)] border-solid ease-in-out border-[var(--solar)] border-opacity-30 hover:border-opacity-50">
            Explore Features
          </Link>
        </div>
    </section>
  );
};

export default CTA;

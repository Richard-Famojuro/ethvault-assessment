"use client";
import { howLendingWorksSteps } from "@/data/dashboard/howItWorks";
import React from "react";
import Image from "next/image";


const HowItWorks = ({collapsed, toggleCollapse}:{collapsed:boolean, toggleCollapse:() => void}) => {

  return (
    <section className="w-full flex flex-col lg:gap-6 md:gap-5 gap-4 p-4 rounded-xl bg-white/10 border border-gray-700">
      <h2 className="lg:text-2xl text-lg font-semibold lg:text-center">How Lending Works</h2>

    <div className="w-full grid lg:gap-0 md:gap-x-16 grid-cols-2 lg:grid-cols-4 overflow-hidden transition-all duration-500 ease-in-out ">
      {howLendingWorksSteps.map((step, index) => (
        <div
          key={index}
          className="group relative flex flex-col items-center gap-2 text-center p-4 border border-transparent hover:border-gray-700 rounded-xl hover:bg-gray-200/10 transition-colors"
        >
          
          <div className="relative mb-2 size-24 flex items-center justify-center">
             <div className="absolute inset-0 isolate z-[2] hidden contain-strict lg:block">
                <div className="absolute rounded-xl opacity-0 h-24 w-24 group-hover:opacity-15 -rotate-45 transition-opacity duration-300 bg-[radial-gradient(50%_50%_at_50%_50%,#ff4dfe_0,#4318D1_60%,#ffb547_100%)]"></div>
             </div>
            <Image
              src={step.image}
              alt={step.title}
              width={64}
              height={64}
              className="relative z-5 object-contain"
            />
          </div>

          <div className="w-full flex flex-col items-center justify-center gap-1">
              <h3 className="lg:text-lg text-base font-semibold">{step.title}</h3>
              <p className="lg:text-sm text-xs text-[var(--grey)]">{step.description}</p>
          </div>
        </div>
      ))}
    </div>

      <div className="w-full flex justify-center items-center p-4 border-t border-gray-700">
        
        <button className={`relative overflow-hidden rounded-lg px-20 md:py-6 py-5 cursor-pointer ${collapsed && 'hidden'}`}
         onClick={() => {
            toggleCollapse();
            setTimeout(() => {
              collapsed ? window.location.hash = '' : window.location.hash = '#market';
            }, 1000);
          }}


        >
          <span className="absolute inset-px z-10 grid place-items-center lg:text-base text-sm font-medium rounded-lg bg-[var(--background)] hover:bg-[var(--background)]/90 bg-gradient-to-t from-neutral-800">
            {collapsed? 'Close Market' : 'Enter Market'}
          </span>
          <span aria-hidden className="absolute inset-0 z-0 blur-sm button-border"></span>
        </button>
      </div>
     
    </section>
  );
};

export default HowItWorks;


 





   

"use client";
import React from "react";
import VaultCards from "./VaultCards";


const VaultHighlights = ({collapsed, toggleCollapse}:{collapsed:boolean, toggleCollapse:() => void}) => {

  return (
    <section className="w-full flex flex-col lg:gap-6 md:gap-5 gap-4">
    <VaultCards />

      <div className="w-full flex justify-center items-center p-4">
        
        <button className="relative overflow-hidden rounded-lg px-20 md:py-6 py-5 cursor-pointer"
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

export default VaultHighlights;


 





   

'use client';

import Solutions from "@/components/home/Solutions";
import Features from "@/components/home/Features";
import Header from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import Overlay from "@/components/Overlay";
import Security from "@/components/home/Security";
import CTA from "@/components/home/Cta";
import Footer from "@/components/home/Footer";


export default function Home() { 
  return ( 
    <>
      <Overlay />
      <div className="w-full relative flex flex-col">
      <Header/>
      <Hero />
      <Features />
      <Solutions />
      <Security />
      <CTA />
      <Footer />
    </div>
    </>
  );
}

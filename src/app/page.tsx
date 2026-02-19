'use client';
import { useState } from 'react';
import { ThemeProvider } from '@/sections/ThemeContext';
import { Header } from '@/sections/Header';
import { HeroSe } from '@/sections/Hero';
import { LogoTicker } from '@/sections/LogoTicker';
import { ProductShowcase } from '@/sections/ProductShowcase';
import { Pricing } from '@/sections/Pricing';
import  Testimonials  from '@/sections/Testimonials';
import { CallToAction } from '@/sections/CallToAction';
import Footer from '@/sections/Footer';
import Intro from '@/sections/Intro';


export default function Home() {
  const [started, setStarted] = useState(false);

  if (!started) {
    return <Intro onStart={() => setStarted(true)} />;
  }

  return (
    <ThemeProvider>
      <div className="bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-300 min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow">
          <HeroSe />
          <LogoTicker />
          <ProductShowcase />
          <Pricing />
          <Testimonials />
          <CallToAction />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}

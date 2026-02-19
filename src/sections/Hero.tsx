'use client';
import Image from 'next/image';
import cogImage from '@/assets/cog.png';
import noodleImage from '@/assets/noodle.png';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useTheme } from '@/sections/ThemeContext';

export const HeroSe = () => {
  const { isDark } = useTheme();
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const cogRef = useRef<HTMLDivElement>(null);
  const noodleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([titleRef.current, descriptionRef.current, buttonsRef.current], {
        opacity: 0,
        y: 40,
      });

      gsap.set([cogRef.current, noodleRef.current], {
        opacity: 0,
        scale: 0.8,
      });
      const tl = gsap.timeline();

      tl.to(titleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      })
      .to(descriptionRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.5")
      .to(buttonsRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.5")
      .to([cogRef.current, noodleRef.current], {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "back.out(1.7)",
        stagger: 0.2,
      }, "-=0.3");
      gsap.to(cogRef.current, {
        y: -20,
        duration: 4,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1,
        delay: 0.9,
      });

      gsap.to(noodleRef.current, {
        y: -15,
        duration: 3.5,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1,
        delay: 1.2,
      });
      gsap.to(noodleRef.current, {
        rotation: "+=5",
        duration: 6,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1,
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className={`min-h-screen w-full flex items-center px-6 md:px-16 transition-colors duration-500 pt-28 md:pt-0 ${isDark
          ? 'bg-gradient-to-b from-[#0B0F2B] to-[#1A2249]'
          : 'bg-gradient-to-b from-white to-[#D2DCFF]'
        }`}
    >
      <div className="flex flex-col md:flex-row justify-between items-center w-full">
        
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1
            ref={titleRef}
            className={`text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text leading-tight mb-6 ${isDark
                ? 'bg-gradient-to-r from-[#C2DDFF] via-[#729FD9] to-[#506F98]'
                : 'bg-gradient-to-r from-[#506F98] via-[#729FD9] to-[#C2DDFF]'
              }`}
          >
            AdminiX is where your workflow finds harmony.
          </h1>

          <p
            ref={descriptionRef}
            className={`text-base sm:text-lg leading-relaxed mb-8 transition-colors duration-300 ${isDark ? 'text-[#C2DDFF]' : 'text-[#506F98]'
              }`}
          >
            Built to support your rhythm, track your progress, and bring calm to the chaos.
            It's not just about getting things done — it's about doing them your way.
          </p>

          <div
            ref={buttonsRef}
            className="flex flex-col sm:flex-row justify-center md:justify-start gap-4"
          >
            <a
              href="#get-started"
              className={`group font-semibold px-8 py-3 rounded-lg transition-all duration-200 flex items-center space-x-2 min-w-[160px] hover:scale-105 text-center justify-center ${isDark
                  ? 'bg-[#729FD9] text-white hover:bg-[#A1C9FF]'
                  : 'bg-[#729FD9] text-white hover:bg-[#506F98]'
                }`}
            >
              <span>Get Started</span>
            </a>
            <a
              href="#explore"
              className={`group font-semibold px-8 py-3 rounded-lg border-2 transition-all duration-200 min-w-[160px] hover:scale-105 text-center justify-center ${isDark
                  ? 'bg-transparent text-[#C2DDFF] border-[#729FD9] hover:bg-[#1E2A4B]'
                  : 'bg-white text-[#506F98] border-[#C2DDFF] hover:bg-[#E1EEFF]'
                }`}
            >
              Explore
            </a>
          </div>
        </div>
        <div className="relative w-full md:w-1/2 h-[400px] sm:h-[500px] mt-12 md:mt-0">
          <div ref={cogRef} className="absolute top-0 left-12">
            <Image
              src={cogImage}
              alt="Cog Image"
              className="w-[300px] sm:w-[300px] md:w-[320px] lg:w-[600px] xl:w-[600px]"
            />
          </div>

          <div ref={noodleRef} className="hidden lg:block absolute top-[400px] left-[460px] pt-36 rotate-[30deg]">
            <Image src={noodleImage} alt="Noodle" width={220} />
          </div>
        </div>
      </div>
    </section>
  );
};
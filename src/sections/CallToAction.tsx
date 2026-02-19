'use client';
import ArrowRight from '@/assets/arrow-right.svg';
import starImage from '@/assets/star.png';
import springImage from '@/assets/spring.png';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export const CallToAction = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<HTMLDivElement>(null);
  const springRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const translateY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  useEffect(() => {
    const hoverRecords: Array<{
      el: HTMLElement;
      tl: gsap.core.Tween | gsap.core.Timeline;
      enterHandler: () => void;
      leaveHandler: () => void;
    }> = [];

    const ctx = gsap.context(() => {
      if (!headingRef.current || !paragraphRef.current || !buttonsRef.current) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });
      tl.fromTo(headingRef.current, 
        {
          y: 50,
          opacity: 0,
          scale: 0.9
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)"
        }
      );
      tl.fromTo(paragraphRef.current,
        {
          y: 30,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out"
        },
        "-=0.4"
      );
      const buttons = buttonsRef.current.children;
      if (buttons.length > 0) {
        tl.fromTo(buttons,
          {
            y: 40,
            opacity: 0,
            scale: 0.8
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: "back.out(1.2)",
            stagger: 0.2
          },
          "-=0.3"
        )
        Array.from(buttons).forEach((button) => {
          const btn = button as HTMLElement;
          const hoverTl = gsap.timeline({ paused: true });

          hoverTl.to(btn, {
            scale: 1.05,
            y: -2,
            duration: 0.3,
            ease: "power2.out"
          });

          const enterHandler = () => hoverTl.play();
          const leaveHandler = () => hoverTl.reverse();

          btn.addEventListener('mouseenter', enterHandler);
          btn.addEventListener('mouseleave', leaveHandler);

          hoverRecords.push({ el: btn, tl: hoverTl, enterHandler, leaveHandler });
        });
      }
      if (starRef.current) {
        gsap.to(starRef.current, {
          y: -20,
          rotation: 360,
          duration: 20, 
          ease: "none",
          repeat: -1,
          yoyo: false
        });
      }

      
      if (springRef.current) {
        gsap.to(springRef.current, {
          y: 15,
          rotationX: -8,
          duration: 6, 
          ease: "power1.inOut",
          repeat: -1,
          yoyo: true,
          overwrite: false
        });

        
        gsap.to(springRef.current, {
          rotation: 360,
          transformOrigin: "50% 50%",
          duration: 12, 
          ease: "none",
          repeat: -1,
          overwrite: false
        });
      }

    }, sectionRef);

    
    return () => {
      hoverRecords.forEach(({ el, tl, enterHandler, leaveHandler }) => {
        try {
          el.removeEventListener('mouseenter', enterHandler);
          el.removeEventListener('mouseleave', leaveHandler);
        } catch (e) {
          
        }
        try {
          tl.kill();
        } catch (e) {
          
        }
      });

      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-b from-white to-[#D2DCFF] dark:from-[#0C1223] dark:to-[#1B2541] py-24 relative overflow-hidden transition-colors duration-500"
    >
      {/* Decorative images */}
      <motion.div
        ref={starRef}
        className="hidden md:block absolute left-[0px] top-[10px] z-0"
        style={{ translateY }}
      >
        <Image src={starImage} alt="Star" width={240} priority />
      </motion.div>

      <motion.div
        ref={springRef}
        className="hidden md:block absolute right-[0px] top-[30px] z-0"
        style={{ translateY }}
      >
        <Image src={springImage} alt="Spring" width={240} priority />
      </motion.div>

      {/* Main content */}
      <div className="container mx-auto px-4 max-w-5xl text-center relative z-10">
        <h2 
          ref={headingRef}
          className="text-4xl md:text-5xl font-bold text-[#506F98] dark:text-[#C2DDFF] mb-6 leading-tight"
        >
          Sign up for free today
        </h2>

        <p 
          ref={paragraphRef}
          className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Celebrate the joy of accomplishment with an app designed to track your progress and motivate your efforts.
        </p>

        <div 
          ref={buttonsRef}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <button className="group bg-[#729FD9] hover:bg-[#506F98] text-white font-semibold px-10 py-4 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-[#729FD9]/25 flex items-center space-x-2 min-w-[180px] hover:scale-105">
            <span>Get for free</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </button>

          <button className="group bg-white dark:bg-[#1E293B] hover:bg-[#E1EEFF] dark:hover:bg-[#334155] text-[#506F98] dark:text-white font-semibold px-10 py-4 rounded-lg border-2 border-[#C2DDFF] dark:border-gray-600 hover:border-[#729FD9] transition-all duration-200 min-w-[180px] hover:scale-105">
            Learn more
          </button>
        </div>
      </div>
    </section>
  );
};

'use client';
import productImage from '@/assets/product-image.png'; 
import pyramidImage from '@/assets/pyramid.png'; 
import tubeImage from '@/assets/tube.png';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect } from "react"; 
import { useTheme } from '@/sections/ThemeContext';
import clsx from 'clsx';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export const ProductShowcase = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const productImageRef = useRef<HTMLImageElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const translateY = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const { isDark } = useTheme();

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!headingRef.current || !descriptionRef.current || !productImageRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play none none reverse"
        }
      });
      tl.fromTo(headingRef.current,
        {
          y: 50,
          opacity: 0,
          scale: 0.95
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)"
        }
      );
      tl.fromTo(descriptionRef.current,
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
      tl.fromTo(productImageRef.current,
        {
          y: 80,
          opacity: 0,
          scale: 0.9
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power3.out"
        },
        "-=0.3"
      );
      const pyramid = gsap.utils.selector(sectionRef.current)('[data-element="pyramid"]');
      const tube = gsap.utils.selector(sectionRef.current)('[data-element="tube"]');

      if (pyramid.length) {
        gsap.to(pyramid, {
          y: -20,
          rotation: 5,
          duration: 6,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true
        });
      }

      if (tube.length) {
        gsap.to(tube, {
          y: 15,
          rotation: -3,
          duration: 5,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true
        });
      }

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={clsx(
        'py-24 overflow-x-clip',
        isDark
          ? 'bg-gradient-to-b from-[#1E293B] to-[#0F172A]'
          : 'bg-gradient-to-b from-[#FFFFFF] to-[#D2DCFF]'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 
            ref={headingRef}
            className={clsx(
              'text-4xl md:text-5xl font-bold mt-5 mb-6 leading-tight',
              isDark ? 'text-white' : 'text-[#506F98]'
            )}
          >
            Progress, without friction.
          </h2>
          <p 
            ref={descriptionRef}
            className={clsx(
              'text-lg md:text-xl mt-5 max-w-3xl mx-auto leading-relaxed',
              isDark ? 'text-gray-300' : 'text-gray-600'
            )}
          >
            Plan, organize, and execute with ease using <strong className='text-[#729FD9]'>ADMINIX</strong> – <br />
            a next-gen workspace built for people who make things happen.
          </p>
        </div>

        <div className="relative mt-10">
          <Image
            ref={productImageRef}
            src={productImage}
            alt="Product Image"
            className="mx-auto"
          />

          <motion.div
            data-element="pyramid"
            className="hidden md:block absolute -right-36 -top-32"
            style={{ translateY }}
          >
            <Image
              src={pyramidImage}
              alt="Pyramid Image"
              height={262}
              width={262}
            />
          </motion.div>

          <motion.div
            data-element="tube"
            className="hidden md:block absolute bottom-24 -left-36"
            style={{ translateY }}
          >
            <Image
              src={tubeImage}
              alt="Tube Image"
              height={248}
              width={248}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
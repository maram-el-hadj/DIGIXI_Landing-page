'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Star, Quote } from 'lucide-react';
import { useTheme } from '@/sections/ThemeContext';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

/* -------- Types -------- */
interface Testimonial {
  name: string;
  role: string;
  company: string;
  image: string;
  quote: string;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
  isActive: boolean;
  onClick: () => void;
  cardRef?: React.Ref<HTMLDivElement>;
}

/* -------- TestimonialCard -------- */
const TestimonialCard: React.FC<TestimonialCardProps> = ({
  testimonial,
  isActive,
  onClick,
  cardRef,
}) => {
  const { isDark } = useTheme();

  return (
    <div
      ref={cardRef as any}
      className={`cursor-pointer transition-all duration-500 transform ${
        isActive ? 'scale-105 opacity-100' : 'scale-95 opacity-70 hover:opacity-85'
      }`}
      onClick={onClick}
    >
      <div
        className={`rounded-2xl p-8 shadow-lg border-2 transition-all duration-300 ${
          isDark
            ? isActive
              ? 'bg-[#1e293b] border-[#729FD9] shadow-[#729FD9]/20'
              : 'bg-[#0f172a] border-[#334155] hover:border-[#475569]'
            : isActive
            ? 'bg-white border-[#729FD9] shadow-[#729FD9]/20'
            : 'bg-white border-[#E1EEFF] hover:border-[#C2DDFF]'
        }`}
      >
        <div className="flex items-center mb-6">
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className={`w-16 h-16 rounded-full object-cover mr-4 ${
              isDark ? 'border-[#334155] border' : 'border-[#E1EEFF] border'
            }`}
          />
          <div>
            <h4 className={`font-semibold text-lg ${isDark ? 'text-white' : 'text-[#506F98]'}`}>
              {testimonial.name}
            </h4>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{testimonial.role}</p>
            <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{testimonial.company}</p>
          </div>
        </div>

        <div className="flex items-center mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 text-[#729FD9] fill-current" />
          ))}
        </div>

        <div className="relative">
          <Quote className={`absolute -top-2 -left-2 w-8 h-8 ${isDark ? 'text-[#334155]' : 'text-[#E1EEFF]'}`} />
          <p className={`leading-relaxed pl-6 italic ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            "{testimonial.quote}"
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------- Section principale -------- */
const Testimonials: React.FC = () => {
  const { isDark } = useTheme();

  const testimonials: Testimonial[] = [
    {
      name: 'Sara Yaich',
      role: 'Product Manager',
      company: 'TechFlow Inc.',
      image:
        'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      quote:
        "This platform transformed how our team collaborates. The AI-powered insights helped us increase productivity by 40% in just three months.",
    },
    {
      name: 'Ramez Souki',
      role: 'Startup Founder',
      company: 'InnovateLab',
      image:
        'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      quote:
        'From solo work to scaling our team of 15, this solution grew with us seamlessly. The automation features are game-changing.',
    },
    {
      name: 'Lina Masmoudi',
      role: 'Freelance Consultant',
      company: 'Independent',
      image:
        'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
      quote:
        'As a solo professional, I needed something powerful yet simple. The free tier gave me everything I needed to start.',
    },
  
  ];

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const subtitle2Ref = useRef<HTMLParagraphElement | null>(null);
  const featuredCardRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const dotsRef = useRef<HTMLDivElement | null>(null);
  const statsTitleRef = useRef<HTMLHeadingElement | null>(null);
  const statsDescRef = useRef<HTMLParagraphElement | null>(null);
  const statsGridRef = useRef<HTMLDivElement | null>(null);

  // refs for each grid card
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  /* Auto-rotate */
  useEffect(() => {
    const id = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(id);
  }, [testimonials.length]);

  /* GSAP animations — déclenchées au scroll */
  useEffect(() => {
    const listeners: Array<{ el: HTMLDivElement; enter: (e?: any) => void; leave: (e?: any) => void }> = [];

    const ctx = gsap.context(() => {
      // initial states
      gsap.set([titleRef.current, subtitleRef.current, subtitle2Ref.current], { opacity: 0, y: 50 });
      gsap.set(featuredCardRef.current, { opacity: 0, scale: 0.85, y: 30 });
      gsap.set(cardsRef.current, { opacity: 0, y: 60, scale: 0.95 });
      gsap.set(dotsRef.current, { opacity: 0, y: 20 });
      gsap.set([statsTitleRef.current, statsDescRef.current], { opacity: 0, y: 40 });
      gsap.set(statsGridRef.current?.children || [], { opacity: 0, y: 50, scale: 0.9 });

      // timeline that starts when section hits viewport
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      tl.to(titleRef.current, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' })
        .to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
        .to(subtitle2Ref.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
        .to(featuredCardRef.current, { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'back.out(1.7)' }, '-=0.2')
        .to(cardsRef.current, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out', stagger: 0.1 }, '-=0.4')
        .to(dotsRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.2')
        .to(statsTitleRef.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.1')
        .to(statsDescRef.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
        .to(statsGridRef.current?.children || [], { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.7)', stagger: 0.15 }, '-=0.4');

      // hover animations for each card (with cleanup)
      cardsRef.current.forEach((card) => {
        if (card) {
          const enter = () => {
            gsap.to(card, { y: -8, scale: 1.02, duration: 0.28, ease: 'power2.out' });
          };
          const leave = () => {
            gsap.to(card, { y: 0, scale: 1, duration: 0.28, ease: 'power2.out' });
          };
          card.addEventListener('mouseenter', enter);
          card.addEventListener('mouseleave', leave);
          listeners.push({ el: card, enter, leave });
        }
      });
    }, sectionRef);

    return () => {
      // remove listeners then revert gsap context
      listeners.forEach(({ el, enter, leave }) => {
        el.removeEventListener('mouseenter', enter);
        el.removeEventListener('mouseleave', leave);
      });
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className={`${isDark ? 'bg-[#0F172A]' : 'bg-white'} py-20 px-4`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className={`text-4xl md:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#506F98]'}`}>
            What our users say
          </h2>
          <p ref={subtitleRef} className={`text-xl max-w-3xl mx-auto leading-relaxed mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Real results. Real people
          </p>
          <p ref={subtitle2Ref} className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            Trusted by makers, loved by teams
          </p>
        </div>

        <div className="mb-16">
          <div className="max-w-4xl mx-auto">
            <div ref={featuredCardRef}>
              <TestimonialCard
                testimonial={testimonials[activeTestimonial]}
                isActive={true}
                onClick={() => {}}
                cardRef={featuredCardRef}
              />
            </div>
          </div>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.slice(0, 6).map((testimonial, index) => (
            <TestimonialCard
              key={index}
              testimonial={testimonial}
              isActive={index === activeTestimonial}
              onClick={() => setActiveTestimonial(index)}
              cardRef={(el) => (cardsRef.current[index] = el)}
            />
          ))}
        </div>

        <div ref={dotsRef} className="flex justify-center mt-12 space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeTestimonial ? 'bg-[#729FD9] scale-125' : isDark ? 'bg-gray-600 hover:bg-[#729FD9]' : 'bg-[#C2DDFF] hover:bg-[#729FD9]'
              }`}
            />
          ))}
        </div>

        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 ref={statsTitleRef} className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#506F98]'}`}>
              More than just a tool — it's where ideas turn into real progress
            </h3>
            <p ref={statsDescRef} className={`text-lg max-w-3xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Easy to use. Surprisingly smart. Loved by teams and solo creators worldwide
            </p>
          </div>

          <div ref={statsGridRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className={`rounded-xl p-6 border ${isDark ? 'bg-[#1e293b]/50 border-[#334155] text-white' : 'bg-white/50 border-[#E1EEFF] text-[#506F98]'}`}>
              <div className="text-3xl font-bold mb-2">50K+</div>
              <div className={isDark ? 'text-gray-400' : 'text-gray-600'}>Happy Users</div>
            </div>
            <div className={`rounded-xl p-6 border ${isDark ? 'bg-[#1e293b]/50 border-[#334155] text-white' : 'bg-white/50 border-[#E1EEFF] text-[#506F98]'}`}>
              <div className="text-3xl font-bold mb-2">4.9/5</div>
              <div className={isDark ? 'text-gray-400' : 'text-gray-600'}>Average Rating</div>
            </div>
            <div className={`rounded-xl p-6 border ${isDark ? 'bg-[#1e293b]/50 border-[#334155] text-white' : 'bg-white/50 border-[#E1EEFF] text-[#506F98]'}`}>
              <div className="text-3xl font-bold mb-2">99.9%</div>
              <div className={isDark ? 'text-gray-400' : 'text-gray-600'}>Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

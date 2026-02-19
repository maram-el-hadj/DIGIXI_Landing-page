'use client';
import React, { useEffect, useRef } from "react";
import { Check, Zap, Users, Building2 } from "lucide-react";
import { useTheme } from '@/sections/ThemeContext';
import clsx from 'clsx';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type PricingCardProps = {
  plan: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  buttonText: string;
  isPopular?: boolean;
  icon: React.ElementType;
  cardRef: React.RefObject<HTMLDivElement>;
};

const PricingCard: React.FC<PricingCardProps> = ({
  plan,
  price,
  period,
  description,
  features,
  buttonText,
  isPopular = false,
  icon: Icon,
  cardRef,
}) => {
  const { isDark } = useTheme();

  const bgColor = isPopular
    ? (isDark ? 'bg-[#506F98]' : 'bg-[#729FD9]')
    : (isDark ? 'bg-[#334155]' : 'bg-[#E1EEFF]');

  const borderColor = isPopular
    ? 'border-[#729FD9]'
    : (isDark ? 'border-[#475569]' : 'border-[#E1EEFF]');

  const iconColor = isPopular
    ? 'text-white'
    : (isDark ? 'text-[#C2DDFF]' : 'text-[#506F98]');

  const planTextColor = isDark ? 'text-[#C2DDFF]' : 'text-[#506F98]';
  const descTextColor = isDark ? 'text-gray-300' : 'text-gray-600';
  const featureTextColor = isDark ? 'text-gray-300' : 'text-gray-700';

  const btnBg = isPopular
    ? (isDark ? 'bg-[#506F98] hover:bg-[#729FD9]' : 'bg-[#729FD9] hover:bg-[#506F98]')
    : (isDark ? 'bg-[#475569] hover:bg-[#334155]' : 'bg-[#E1EEFF] hover:bg-[#C2DDFF]');

  const btnText = isPopular
    ? 'text-white'
    : (isDark ? 'text-[#C2DDFF]' : 'text-[#506F98]');

  const btnShadow = isPopular
    ? (isDark ? 'hover:shadow-lg hover:shadow-[#506F98]/50' : 'hover:shadow-lg hover:shadow-[#729FD9]/25')
    : (isDark ? 'hover:shadow-md hover:shadow-[#475569]' : 'hover:shadow-md hover:shadow-[#C2DDFF]');

  return (
    <div
      ref={cardRef}
      className={clsx(
        "relative rounded-2xl shadow-lg border-2 transition-all duration-300 hover:shadow-xl hover:scale-105",
        borderColor,
        isDark ? 'bg-[#1E293B]' : 'bg-white'
      )}
    >
      {isPopular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-[#729FD9] text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
            Most Popular
          </span>
        </div>
      )}

      <div className="p-8">
        <div className="text-center mb-8">
          <div className={clsx("inline-flex items-center justify-center w-16 h-16 rounded-full mb-4", bgColor)}>
            <Icon className={clsx("w-8 h-8", iconColor)} />
          </div>
          <h3 className={clsx("text-2xl font-bold mb-2", planTextColor)}>{plan}</h3>
          <p className={clsx("text-sm", descTextColor)}>{description}</p>
        </div>

        <div className="text-center mb-8">
          <div className={clsx("flex items-baseline justify-center", planTextColor)}>
            <span className="text-5xl font-bold">{price}</span>
            {period && <span className={clsx("ml-2", isDark ? 'text-gray-400' : 'text-gray-500')}>{period}</span>}
          </div>
        </div>

        <ul className="space-y-4 mb-8">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-center">
              <div className="w-5 h-5 bg-[#C2DDFF] rounded-full flex items-center justify-center mr-3">
                <Check className="w-3 h-3 text-[#506F98]" />
              </div>
              <span className={clsx("text-sm", featureTextColor)}>{feature}</span>
            </li>
          ))}
        </ul>

        <button
          className={clsx(
            "w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300",
            btnBg,
            btnText,
            btnShadow
          )}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export const Pricing: React.FC = () => {
  const { isDark } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  const pricingPlans: (Omit<PricingCardProps, 'cardRef'> & { cardRef: React.RefObject<HTMLDivElement> })[] = [
    {
      plan: "Free",
      price: "$0",
      period: "/month",
      description: "Start for free — perfect for focused personal work",
      icon: Zap,
      features: [
        "Up to 5 project members",
        "Unlimited tasks and projects",
        "2GB storage",
        "Integrations",
        "Basic support",
        "Mobile app access",
      ],
      buttonText: "Get Started for Free",
      cardRef: card1Ref,
    },
    {
      plan: "Pro",
      price: "$9",
      period: "/month",
      description: "Secure collaboration with no limits",
      icon: Users,
      features: [
        "Up to 50 project members",
        "Unlimited tasks and projects",
        "50GB storage",
        "Integrations",
        "Priority support",
        "Advanced support",
        "Export support",
      ],
      buttonText: "Sign Up Now",
      cardRef: card2Ref,
    },
    {
      plan: "Business",
      price: "$19",
      period: "/month",
      description: "Go Business to unlock AI-powered insights & smart automations",
      icon: Building2,
      features: [
        "Up to 5 project members",
        "Unlimited tasks and projects",
        "200GB storage",
        "Integrations",
        "Dedicated account manager",
        "Custom fields",
        "Advanced analytics",
        "Export capabilities",
        "API access",
        "Advanced security features",
      ],
      buttonText: "Sign Up Now",
      isPopular: true,
      cardRef: card3Ref,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        }
      });

      gsap.set([titleRef.current, subtitleRef.current, descriptionRef.current], {
        opacity: 0,
        y: 50,
      });

      gsap.set([card1Ref.current, card2Ref.current, card3Ref.current], {
        opacity: 0,
        y: 80,
        scale: 0.9,
      });

      gsap.set(footerRef.current, {
        opacity: 0,
        y: 30,
      });

      timeline
        .to(titleRef.current, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        })
        .to(subtitleRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        }, "-=0.6")
        .to(descriptionRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        }, "-=0.4")
        .to([card1Ref.current, card2Ref.current, card3Ref.current], {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "back.out(1.7)",
          stagger: 0.2,
        }, "-=0.2")
        .to(footerRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        }, "-=0.4");

      [card1Ref.current, card2Ref.current, card3Ref.current].forEach((card) => {
        if (card) {
          card.addEventListener('mouseenter', () => {
            gsap.to(card, {
              y: -10,
              duration: 0.3,
              ease: "power2.out",
            });
          });

          card.addEventListener('mouseleave', () => {
            gsap.to(card, {
              y: 0,
              duration: 0.3,
              ease: "power2.out",
            });
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={clsx('py-24 min-h-screen', isDark ? 'bg-[#0F172A]' : 'bg-white')}>
      <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className={clsx('text-4xl md:text-5xl font-bold mb-4', isDark ? 'text-[#C2DDFF]' : 'text-[#506F98]')}>
            Simple, scalable, smart
          </h2>
          <h3 ref={subtitleRef} className="text-2xl font-semibold mb-6 text-[#729FD9]">
            Start free. Scale smart
          </h3>
          <p ref={descriptionRef} className={clsx('text-xl max-w-3xl mx-auto leading-relaxed', isDark ? 'text-gray-300' : 'text-gray-600')}>
            From solo to smart teams. Choose your pace. Unlock your potential.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6">
          {pricingPlans.map((plan, idx) => (
            <PricingCard key={idx} {...plan} />
          ))}
        </div>

        <div ref={footerRef} className={clsx('text-center mt-16', isDark ? 'text-gray-400' : 'text-gray-600')}>
          <p className="mb-6">
            All plans include a 14-day free trial. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center text-sm mr-4">
              <Check className="w-4 h-4 text-[#729FD9] mr-2" />
              Cancel anytime
            </div>
            <div className="flex items-center text-sm mr-4">
              <Check className="w-4 h-4 text-[#729FD9] mr-2" />
              24/7 customer support
            </div>
            <div className="flex items-center text-sm">
              <Check className="w-4 h-4 text-[#729FD9] mr-2" />
              SSL security
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

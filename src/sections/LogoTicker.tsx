'use client';
import { useTheme } from '@/sections/ThemeContext'; 
import acmeLogo from '@/assets/logo-acme.png';
import quantumLogo from '@/assets/logo-quantum.png';
import echoLogo from '@/assets/logo-echo.png';
import celestialLogo from '@/assets/logo-celestial.png';
import pulseLogo from '@/assets/logo-pulse.png';
import apexLogo from '@/assets/logo-apex.png';
import Image from 'next/image';
import { motion } from 'framer-motion';

export const LogoTicker = () => {
  const { isDark } = useTheme(); 

  return (
    <div className={`py-8 md:py-12 transition-colors duration-500 ${
      isDark ? 'bg-[#0B0F2B]' : 'bg-white'
    }`}>
      <div className="container">
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black,transparent)]">
          <motion.div
            className="flex gap-14 flex-none pr-14"
            animate={{
              translateX: '-50%',
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
              repeatType: 'loop',
            }}
          >
            <Image src={acmeLogo} alt="Acme Logo" className="logo-ticker-image" />
            <Image src={quantumLogo} alt="Quantum Logo" />
            <Image src={echoLogo} alt="Echo Logo" />
            <Image src={celestialLogo} alt="Celestial Logo" />
            <Image src={pulseLogo} alt="Pulse Logo" />
            <Image src={apexLogo} alt="Apex Logo" />
            {/* Duplicate for continuous scroll */}
            <Image src={acmeLogo} alt="Acme Logo" className="logo-ticker-image" />
            <Image src={quantumLogo} alt="Quantum Logo" />
            <Image src={echoLogo} alt="Echo Logo" />
            <Image src={celestialLogo} alt="Celestial Logo" />
            <Image src={pulseLogo} alt="Pulse Logo" />
            <Image src={apexLogo} alt="Apex Logo" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

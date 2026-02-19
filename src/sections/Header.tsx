'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useTheme } from '@/sections/ThemeContext';
import './header.css';
import { useRouter } from 'next/navigation';

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAdminix, setShowAdminix] = useState(true);
  const [mounted, setMounted] = useState(false);
  const { isDark } = useTheme();
  const router = useRouter();

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Features', href: '#features' },
    { name: 'Customers', href: '#customers' },
    { name: 'Updates', href: '#updates' },
    { name: 'Help', href: '#help' },
    { name: 'Contact Us', href: '/contact' },
  ];

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setShowAdminix(window.scrollY <= 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      router.push(href);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 backdrop-blur-md shadow-sm border-b 
        ${isDark ? 'bg-[#131B6A]/80 border-[#0E1AE8]' : 'bg-white/70 border-[#C2DDFF]'}`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Image
              src="/adminixlogo-1.png"
              alt="Logo"
              width={40}
              height={40}
              priority
            />
            <span
              className={`text-xl font-bold transition-all duration-700 ${
                mounted && showAdminix ? 'opacity-100' : 'opacity-0'
              } ${isDark ? 'text-white' : 'text-[#506F98]'}`}
            >
              AdminiX
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.href)}
                className={`transition font-medium ${
                  isDark
                    ? 'text-[#E9A8F5] hover:text-[#95F6FF]'
                    : 'text-[#506F98] hover:text-[#729FD9]'
                }`}
              >
                {link.name}
              </button>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link href="#get-started" legacyBehavior>
              <a
                className={`px-5 py-2 rounded-lg font-medium transition ${
                  isDark
                    ? 'bg-[#E9A8F5] text-[#131B6A] hover:bg-[#D4DFFF]'
                    : 'bg-[#729FD9] text-white hover:bg-[#506F98]'
                }`}
              >
                Get Started
              </a>
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`${
                isDark ? 'text-white' : 'text-[#506F98]'
              } focus:outline-none`}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className={`fixed inset-0 z-40 backdrop-blur-xl px-6 py-8 flex flex-col items-center justify-center gap-8 md:hidden transition-all duration-300 ${
            isDark ? 'bg-[#131B6A]/90 text-white' : 'bg-white/95 text-[#506F98]'
          }`}
        >
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleLinkClick(link.href)}
              className={`text-xl font-semibold transition ${
                isDark ? 'hover:text-[#95F6FF]' : 'hover:text-[#729FD9]'
              }`}
            >
              {link.name}
            </button>
          ))}
          <Link href="#get-started" legacyBehavior>
            <a
              onClick={() => setMenuOpen(false)}
              className={`px-6 py-3 rounded-lg font-semibold transition ${
                isDark
                  ? 'bg-[#E9A8F5] text-[#131B6A] hover:bg-[#D4DFFF]'
                  : 'bg-[#729FD9] text-white hover:bg-[#506F98]'
              }`}
            >
              Get Started
            </a>
          </Link>
        </div>
      )}
    </>
  );
};
'use client';
import React from 'react';
import Image from 'next/image';
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Sun,
  Moon,
  Heart,
} from 'lucide-react';

import logo from '@/assets/logosaas.png';
import { useTheme } from '@/sections/ThemeContext'; 

const Footer = () => {
  const { isDark, toggleTheme } = useTheme();

  const footerLinks = {
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Our Team', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Contact', href: '#' },
    ],
    services: [
      { name: 'AI Solutions', href: '#' },
      { name: 'Digital Strategy', href: '#' },
      { name: 'UX Consulting', href: '#' },
      { name: 'Cloud Dev', href: '#' },
    ],
    resources: [
      { name: 'Blog', href: '#' },
      { name: 'Docs', href: '#' },
      { name: 'Support', href: '#' },
      { name: 'Privacy', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
  ];

  return (
    <footer
      className={`transition-colors duration-300 ${
        isDark ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* LOGO & DESCRIPTION */}
          <div>
            <div className="mb-6">
              <Image src="/adminixlogo-1.png" alt="Logo" width={40} height={40} priority />
            </div>
            <p className={`text-sm mb-6 leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              DIGIXI builds future-ready SaaS & AI-powered platforms for modern businesses.
            </p>

            {/* CONTACT INFO */}
            <div className="space-y-3">
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-3 text-[#729FD9]" />
                <span className="text-sm">contact@digix.tn</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-3 text-[#729FD9]" />
                <span className="text-sm">+216 25 55 66 33</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-3 text-[#729FD9]" />
                <span className="text-sm">Sfax 3021, Sfax</span>
              </div>
            </div>
          </div>

          {/* LINKS */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-lg font-semibold mb-4 capitalize">{section}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className={`text-sm hover:text-[#729FD9] transition-colors duration-200 ${
                        isDark ? 'text-gray-300' : 'text-gray-600'
                      }`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* SUBSCRIPTION */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Stay Updated</h3>
            <p className={`text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Get the latest updates and news from DIGIXI.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className={`flex-1 px-3 py-2 text-sm rounded-l-lg border focus:outline-none focus:ring-2 focus:ring-[#729FD9] ${
                  isDark
                    ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              />
              <button className="px-4 py-2 text-sm font-medium text-white bg-[#729FD9] rounded-r-lg hover:bg-[#506F98] transition-colors duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div
        className={`border-t ${
          isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-[#E1EEFF]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <div className="flex items-center text-sm">
            <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>
              © 2025 DIGIXI Innovations. 
Built by Maram El Hadj.

            </span>
            
            <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>All rights reserved.</span>
          </div>

          <div className="flex items-center space-x-6">
            {/* SOCIAL ICONS */}
            <div className="flex space-x-4">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={`p-2 rounded-lg hover:scale-110 transition ${
                    isDark ? 'text-gray-400 hover:bg-gray-700' : 'text-gray-500 hover:bg-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* THEME TOGGLE */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg hover:scale-110 transition ${
                isDark
                  ? 'text-yellow-400 hover:text-yellow-300 hover:bg-gray-700'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-white'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

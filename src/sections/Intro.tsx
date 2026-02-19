import React, { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';

interface IntroProps {
  onStart?: () => void;
}

const Intro: React.FC<IntroProps> = ({ onStart }) => {
  const [showWelcome, setShowWelcome] = useState(false);
  const [showAdminix, setShowAdminix] = useState(false);
  const [showParagraph, setShowParagraph] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const handleStart = () => {
    if (onStart) onStart();
  };

  useEffect(() => {
    const welcomeTimer = setTimeout(() => setShowWelcome(true), 500);
    const adminixTimer = setTimeout(() => setShowAdminix(true), 2800);
    const paragraphTimer = setTimeout(() => setShowParagraph(true), 4000);
    const buttonTimer = setTimeout(() => setShowButton(true), 5200);

    return () => {
      clearTimeout(welcomeTimer);
      clearTimeout(adminixTimer);
      clearTimeout(paragraphTimer);
      clearTimeout(buttonTimer);
    };
  }, []);

  const welcomeText = "Welcome to";
  const adminixText = "AdminiX";

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 animated-gradient"></div>
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <div className="mb-4">
          <div className="text-2xl md:text-4xl font-light text-white/90 mb-2">
            {showWelcome && welcomeText.split('').map((letter, index) => (
              <span 
                key={index} 
                className="inline-block letter-animation"
                style={{ 
                  animationDelay: `${index * 0.15}s`,
                  opacity: 0
                }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </span>
            ))}
          </div>
          <div className={`text-5xl md:text-7xl font-bold text-white transform transition-all duration-1000 ${
            showAdminix 
              ? 'opacity-100 translate-y-0 scale-100' 
              : 'opacity-0 translate-y-8 scale-95'
          }`}>
            {adminixText.split('').map((letter, index) => (
              <span 
                key={index}
                className="inline-block letter-bounce"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {letter}
              </span>
            ))}
          </div>
        </div>
        <div className={`max-w-2xl mx-auto mb-8 transform transition-all duration-1000 delay-300 ${
          showParagraph 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-6'
        }`}>
          <p className="text-lg md:text-xl text-white/85 leading-relaxed font-light">
            Celebrate the joy of accomplishment with an app designed to track your progress,
            motivate your efforts, and celebrate your success.
          </p>
        </div>
        <div className={`transform transition-all duration-1000 delay-500 ${
          showButton 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-6'
        }`}>
          <button  onClick={handleStart}  className="group bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-full hover:bg-white/30 hover:border-white/50 transition-all duration-300 text-lg font-medium flex items-center gap-2 mx-auto hover:scale-105 hover:shadow-2xl">
            Start the Journey
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
      <style jsx>{`
        .animated-gradient {
          background: linear-gradient(
            45deg,
            #729FD9,
            #506F98,
            #E1EEFF,
            #C2DDFF,
            #729FD9,
            #506F98
          );
          background-size: 400% 400%;
          animation: gradientShift 8s ease-in-out infinite;
        }

        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .letter-animation {
          animation: letterFadeIn 0.6s ease-out forwards;
        }

        @keyframes letterFadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .letter-bounce {
          display: inline-block;
          animation: letterBounce 0.8s ease-out forwards;
          opacity: 0;
        }

        @keyframes letterBounce {
          0% { opacity: 0; transform: translateY(30px) scale(0.8); }
          50% { transform: translateY(-10px) scale(1.1); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
};

export default Intro;

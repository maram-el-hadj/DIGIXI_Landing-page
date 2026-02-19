'use client';
import React, { useState, useEffect } from 'react';
import { 
  MapPin, Mail, Phone, Send, Moon, Sun,
  Clock, MessageSquare, User, Building
} from 'lucide-react';
import { useTheme } from '@/sections/ThemeContext';

interface FormData {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
}

export const ContactPage = () => {
  const { isDark: theme, toggleTheme } = useTheme();
  const [formData, setFormData] = useState<FormData>({
    name: '', email: '', company: '', subject: '', message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  
  useEffect(() => {
    if (theme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', company: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-[#E1EEFF] to-[#C2DDFF]'
    }`}>
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className={`text-4xl font-bold mb-2 ${
              theme ? 'text-white' : 'text-[#506F98]'
            }`}>
              Contact Us
            </h1>
            <p className={`text-lg ${
              theme ? 'text-gray-300' : 'text-[#506F98]/80'
            }`}>
              Get in touch with our team
            </p>
          </div>

          <button
            onClick={toggleTheme}
            className={`p-3 rounded-full transition-all duration-300 hover:scale-110 ${
              theme
                ? 'bg-[#729FD9] text-white hover:bg-[#506F98]'
                : 'bg-white text-[#729FD9] hover:bg-[#729FD9] hover:text-white'
            } shadow-lg`}
            aria-label="Toggle theme"
          >
            {theme ? <Sun size={24} /> : <Moon size={24} />}
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Column */}
          <div className="lg:col-span-1 space-y-6">
            {[{
                icon: <MapPin size={24} className="text-[#729FD9]" />, 
                title: 'Our Location', 
                content: (
                  <p className="leading-relaxed">
                    Route tunis Klm 9 Cité Ons 5<br />
                    Pépiniére III Bureau EP3<br />
                    Sfax 3021, Sfax<br />
                    Tunisia
                  </p>
                )
              },
              {
                icon: <Mail size={24} className="text-[#729FD9]" />, 
                title: 'Email Us', 
                content: (
                  <>
                    <a href="mailto:contact@adminix.com" className="block hover:text-[#729FD9]">contact@digix.tn</a>
                    
                  </>
                )
              },
              {
                icon: <Phone size={24} className="text-[#729FD9]" />, 
                title: 'Call Us', 
                content: (
                  <>
                    <a href="tel:+21674123456" className="block hover:text-[#729FD9]">+216 25 55 66 33</a>
                    
                  </>
                )
              },
              {
                icon: <Clock size={24} className="text-[#729FD9]" />, 
                title: 'Business Hours', 
                content: (
                  <>
                    <div className="flex justify-between"><span>Mon - Fri</span><span>9:00 AM - 6:00 PM</span></div>
                    <div className="flex justify-between"><span>Saturday</span><span>9:00 AM - 2:00 PM</span></div>
                    <div className="flex justify-between"><span>Sunday</span><span>Closed</span></div>
                  </>
                )
              }
            ].map((card, i) => (
              <div 
                key={i} 
                className={`p-6 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] ${
                  theme ? 'bg-gray-800 border border-gray-700' : 'bg-white/90 backdrop-blur-sm'
                }`}
              >
                <div className="flex items-center mb-4 text-[#729FD9]">
                  <div className="p-3 rounded-full bg-[#729FD9]/10 mr-4">{card.icon}</div>
                  <h3 className="text-xl font-semibold">{card.title}</h3>
                </div>
                <div className={`space-y-2 ${
                  theme ? 'text-gray-300' : 'text-[#506F98]'
                }`}>
                  {card.content}
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-2">
            <div className={`p-8 rounded-2xl shadow-xl ${
              theme ? 'bg-gray-800 border border-gray-700' : 'bg-white/90 backdrop-blur-sm'
            }`}>
              <div className="flex items-center mb-6 text-[#729FD9]">
                <div className="p-3 rounded-full bg-[#729FD9]/10 mr-4">
                  <MessageSquare size={24} className="text-[#729FD9]" />
                </div>
                <h3 className="text-2xl font-semibold">Send us a Message</h3>
              </div>

              {submitted && (
                <div className="mb-6 p-4 rounded-lg bg-green-100 border border-green-200 text-green-800">
                  <p className="font-medium">Thank you for your message!</p>
                  <p className="text-sm">We'll get back to you within 24 hours.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid md:grid-cols-2 gap-6">
                  {[{
                    name: 'name',
                    icon: <User size={16} className="inline mr-2" />,
                    label: 'Full Name *',
                    type: 'text',
                    placeholder: 'Enter your full name',
                    required: true
                  }, {
                    name: 'email',
                    icon: <Mail size={16} className="inline mr-2" />,
                    label: 'Email Address *',
                    type: 'email',
                    placeholder: 'Enter your email address',
                    required: true
                  }].map((input, i) => (
                    <div key={i}>
                      <label className={`block text-sm font-medium mb-2 ${
                        theme ? 'text-gray-300' : 'text-[#506F98]'
                      }`}>
                        {input.icon}{input.label}
                      </label>
                      <input
                        type={input.type}
                        name={input.name}
                        value={formData[input.name as keyof FormData]}
                        onChange={handleInputChange}
                        required={input.required}
                        placeholder={input.placeholder}
                        className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-[#729FD9] focus:border-transparent transition-all duration-200 ${
                          theme
                            ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                            : 'bg-white border-[#C2DDFF] text-[#506F98] placeholder-gray-500'
                        }`}
                      />
                    </div>
                  ))}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {[{
                    name: 'company',
                    icon: <Building size={16} className="inline mr-2" />,
                    label: 'Company',
                    type: 'text',
                    placeholder: 'Enter your company name'
                  }, {
                    name: 'subject',
                    label: 'Subject *',
                    type: 'text',
                    placeholder: 'Enter the subject',
                    required: true
                  }].map((input, i) => (
                    <div key={i}>
                      <label className={`block text-sm font-medium mb-2 ${
                        theme ? 'text-gray-300' : 'text-[#506F98]'
                      }`}>
                        {input.icon}{input.label}
                      </label>
                      <input
                        type={input.type}
                        name={input.name}
                        value={formData[input.name as keyof FormData]}
                        onChange={handleInputChange}
                        required={input.required}
                        placeholder={input.placeholder}
                        className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-[#729FD9] focus:border-transparent transition-all duration-200 ${
                          theme
                            ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                            : 'bg-white border-[#C2DDFF] text-[#506F98] placeholder-gray-500'
                        }`}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    theme ? 'text-gray-300' : 'text-[#506F98]'
                  }`}>
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    placeholder="Enter your message..."
                    className={`w-full px-4 py-3 rounded-lg border resize-none focus:ring-2 focus:ring-[#729FD9] focus:border-transparent transition-all duration-200 ${
                      theme
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-[#C2DDFF] text-[#506F98] placeholder-gray-500'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 px-6 rounded-lg font-semibold text-white transition-all duration-300 transform hover:scale-[1.02] focus:ring-4 focus:ring-[#729FD9]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center ${
                    isSubmitting
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-[#729FD9] to-[#506F98] hover:from-[#506F98] hover:to-[#729FD9] shadow-lg hover:shadow-xl'
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Sending...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <Send size={20} className="mr-2" />
                      Send Message
                    </div>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
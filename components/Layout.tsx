
import React, { useState, useEffect } from 'react';
import { PageView } from '../types';
import { CHURCH_NAME } from '../constants';
import { Chatbot } from './Chatbot';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

export const Navigation: React.FC<{ currentPage: PageView; onNavigate: (page: PageView) => void }> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; value: PageView }[] = [
    { label: 'Home', value: 'home' },
    { label: 'About', value: 'about' },
    { label: 'Ministries', value: 'ministries' },
    { label: 'Sermons', value: 'sermons' },
    { label: 'Events', value: 'events' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav className={`fixed w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="h-10 w-10 bg-gradient-to-br from-primary-600 to-secondary-500 rounded-full flex items-center justify-center mr-3 shadow-lg">
               {/* Simplified Logo Icon */}
               <span className="material-symbols-outlined text-white" style={{ fontSize: '24px' }}>church</span>
            </div>
            <div>
              <h1 className={`font-serif font-bold text-xl leading-none tracking-wide ${isScrolled ? 'text-primary-800' : 'text-white'}`}>
                THE SPLENDID
              </h1>
              <span className={`text-xs font-medium tracking-[0.2em] ${isScrolled ? 'text-secondary-600' : 'text-accent-500'}`}>
                CHURCH
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => onNavigate(link.value)}
                className={`text-sm font-medium transition-colors hover:text-secondary-500 ${
                  currentPage === link.value 
                    ? 'text-secondary-500 font-bold' 
                    : isScrolled ? 'text-gray-700' : 'text-gray-200'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => onNavigate('give')}
              className="bg-accent-500 hover:bg-accent-600 text-white px-5 py-2.5 rounded-full font-semibold transition-transform transform hover:scale-105 shadow-md"
            >
              Give Online
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-md ${isScrolled ? 'text-gray-700' : 'text-white'}`}
            >
              <span className="material-symbols-outlined">
                {isMobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-lg border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => {
                  onNavigate(link.value);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  currentPage === link.value ? 'text-primary-600 bg-primary-50' : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => {
                onNavigate('give');
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-center mt-4 bg-accent-500 text-white px-5 py-3 rounded-md font-semibold"
            >
              Give Online
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export const Footer: React.FC<{ onNavigate: (page: PageView) => void }> = ({ onNavigate }) => {
  return (
    <footer className="bg-dark-900 text-white pt-16 pb-8 border-t-4 border-primary-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-4">
              <div className="h-8 w-8 bg-gradient-to-br from-primary-600 to-secondary-500 rounded-full flex items-center justify-center mr-2">
                 <span className="material-symbols-outlined text-white text-sm">church</span>
              </div>
              <h2 className="font-serif font-bold text-lg text-white">THE SPLENDID<br/><span className="text-secondary-500 text-xs tracking-widest">CHURCH</span></h2>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              A community dedicated to spreading hope, love, and the message of Christ to our city and beyond.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'twitter', 'instagram', 'youtube'].map((social) => (
                <a key={social} href="#" className="text-gray-400 hover:text-accent-500 transition-colors">
                  <span className="capitalize">{social.charAt(0)}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-serif font-semibold mb-4 text-primary-300">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">About Us</button></li>
              <li><button onClick={() => onNavigate('ministries')} className="hover:text-white transition-colors">Ministries</button></li>
              <li><button onClick={() => onNavigate('sermons')} className="hover:text-white transition-colors">Sermons</button></li>
              <li><button onClick={() => onNavigate('events')} className="hover:text-white transition-colors">Events</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-serif font-semibold mb-4 text-primary-300">Service Times</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <strong className="block text-white">Sunday Worship</strong>
                9:00 AM & 11:00 AM
              </li>
              <li>
                <strong className="block text-white">Wednesday Night</strong>
                7:00 PM (Youth & Adult Study)
              </li>
              <li>
                <strong className="block text-white">Online Stream</strong>
                Sundays at 11:00 AM
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-serif font-semibold mb-4 text-primary-300">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start">
                <span className="material-symbols-outlined mr-2 text-accent-500 text-lg">location_on</span>
                <span>1234 Faith Avenue<br/>City of Grace, ST 54321</span>
              </li>
              <li className="flex items-center">
                <span className="material-symbols-outlined mr-2 text-accent-500 text-lg">call</span>
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <span className="material-symbols-outlined mr-2 text-accent-500 text-lg">mail</span>
                <span>hello@splendidchurch.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} {CHURCH_NAME}. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex items-center space-x-6">
            <button onClick={() => onNavigate('admin')} className="hover:text-gray-300">Staff Portal</button>
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<LayoutProps> = ({ children, currentPage, onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 relative">
      <Navigation currentPage={currentPage} onNavigate={onNavigate} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer onNavigate={onNavigate} />
      <Chatbot />
    </div>
  );
};

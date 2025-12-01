import React from 'react';
import { PageView } from '../types';
import { EVENTS, SERMONS } from '../constants';

interface HomeProps {
  onNavigate: (page: PageView) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 transform scale-105"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")',
          }}
        >
          {/* Gradient Overlay using Brand Colors */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-800/80 to-secondary-900/60 mix-blend-multiply"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
          <span className="inline-block py-1 px-3 rounded-full bg-accent-500/20 border border-accent-500/50 text-accent-400 text-sm font-semibold tracking-wider mb-6 animate-slide-up">
            WELCOME HOME
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Experience the <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-secondary-200">Splendor</span> of God's Love
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light animate-slide-up" style={{ animationDelay: '0.2s' }}>
            A place to belong, believe, and become who God created you to be.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <button 
              onClick={() => onNavigate('events')}
              className="px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Plan A Visit
            </button>
            <button 
              onClick={() => onNavigate('sermons')}
              className="px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-800 rounded-full font-bold text-lg transition-all"
            >
              Watch Online
            </button>
          </div>
        </div>
      </section>

      {/* Quick Info Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: 'church', title: 'Join Us Sundays', desc: '9:00 AM & 11:00 AM', sub: 'In-person & Online', action: 'Directions', link: 'contact' },
              { icon: 'groups', title: 'Connect Groups', desc: 'Find your community', sub: 'Weekly gatherings', action: 'Find a Group', link: 'ministries' },
              { icon: 'child_care', title: 'Splendid Kids', desc: 'Safe & Fun', sub: 'Ages 0-12', action: 'Learn More', link: 'ministries' },
            ].map((item, idx) => (
              <div key={idx} className="group p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:border-primary-200 hover:shadow-xl transition-all duration-300">
                <div className="h-14 w-14 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 font-medium">{item.desc}</p>
                <p className="text-gray-500 text-sm mb-6">{item.sub}</p>
                <button 
                  onClick={() => onNavigate(item.link as PageView)}
                  className="text-secondary-600 font-semibold flex items-center group-hover:text-secondary-700"
                >
                  {item.action} <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h4 className="text-primary-600 font-bold tracking-wider uppercase mb-2">Calendar</h4>
              <h2 className="text-4xl font-serif font-bold text-gray-900">Upcoming Events</h2>
            </div>
            <button 
              onClick={() => onNavigate('events')}
              className="hidden md:flex items-center text-gray-600 hover:text-primary-600 font-medium"
            >
              View Full Calendar <span className="material-symbols-outlined ml-1">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {EVENTS.slice(0, 3).map((event) => (
              <div key={event.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${event.image})` }}>
                  <div className="w-full h-full bg-black/20 hover:bg-black/10 transition-colors"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-accent-600 font-bold mb-2">
                    <span className="material-symbols-outlined text-sm mr-1">calendar_today</span>
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">{event.description}</p>
                  <button onClick={() => onNavigate('events')} className="text-primary-600 font-semibold text-sm hover:underline">Event Details</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Sermon Banner */}
      <section className="relative bg-dark-900 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-primary-900 opacity-90"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-2 text-accent-400 font-bold tracking-wider mb-4">
                <span className="h-0.5 w-8 bg-accent-400"></span>
                <span>LATEST MESSAGE</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                {SERMONS[0].title}
              </h2>
              <p className="text-primary-200 text-lg mb-8 max-w-lg">
                {SERMONS[0].description}
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="flex items-center px-6 py-3 bg-white text-primary-900 rounded-full font-bold hover:bg-gray-100 transition-colors">
                  <span className="material-symbols-outlined mr-2">play_circle</span>
                  Watch Now
                </button>
                <button className="flex items-center px-6 py-3 border border-white/30 text-white rounded-full font-bold hover:bg-white/10 transition-colors">
                  <span className="material-symbols-outlined mr-2">headphones</span>
                  Listen
                </button>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img src={SERMONS[0].thumbnail} alt="Sermon Thumbnail" className="w-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                <p className="text-white font-serif italic text-lg">{SERMONS[0].speaker}</p>
                <p className="text-gray-300 text-sm">{SERMONS[0].series} Series</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

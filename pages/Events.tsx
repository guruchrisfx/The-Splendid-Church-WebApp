import React from 'react';
import { EVENTS } from '../constants';

export const Events: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <div className="bg-dark-900 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Church Calendar</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Stay up to date with what's happening at The Splendid Church.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {EVENTS.map((event) => (
            <div key={event.id} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur rounded-lg p-2 text-center shadow-md min-w-[60px]">
                  <span className="block text-xs font-bold text-gray-500 uppercase tracking-wide">{new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                  <span className="block text-2xl font-bold text-primary-600 leading-none">{new Date(event.date).getDate()}</span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-secondary-500 text-white text-xs font-bold rounded-full shadow-sm">{event.category}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2 group-hover:text-primary-700 transition-colors">{event.title}</h3>
                <div className="flex flex-col space-y-2 mb-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <span className="material-symbols-outlined text-lg mr-2 text-accent-500">schedule</span>
                    {event.time}
                  </div>
                  <div className="flex items-center">
                    <span className="material-symbols-outlined text-lg mr-2 text-accent-500">location_on</span>
                    {event.location}
                  </div>
                </div>
                <p className="text-gray-600 mb-6">{event.description}</p>
                <button className="w-full py-3 border border-primary-200 text-primary-700 font-semibold rounded-lg hover:bg-primary-50 transition-colors">
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

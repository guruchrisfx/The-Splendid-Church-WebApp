
import React, { useState } from 'react';
import { SERMONS } from '../constants';
import { Sermon } from '../types';

export const Sermons: React.FC = () => {
  const [selectedSeries, setSelectedSeries] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Get unique series for filter
  const allSeries = ['All', ...Array.from(new Set(SERMONS.map(s => s.series)))];

  const filteredSermons = SERMONS.filter(sermon => {
    const matchesSeries = selectedSeries === 'All' || sermon.series === selectedSeries;
    const matchesSearch = sermon.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          sermon.speaker.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSeries && matchesSearch;
  });

  const featuredSermon = SERMONS[0];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-primary-900 text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900 to-secondary-900 opacity-90"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Sermon Library</h1>
          <p className="text-primary-100 max-w-2xl mx-auto text-lg leading-relaxed">
            Explore our archive of life-changing messages. Watch, listen, and grow in your faith from anywhere, at any time.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        {/* Featured Sermon */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-16 border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            <div className="lg:col-span-2 h-64 lg:h-auto bg-black relative group cursor-pointer">
              <img 
                src={featuredSermon.thumbnail} 
                alt={featuredSermon.title} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-20 w-20 bg-accent-500 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-white text-4xl">play_arrow</span>
                </div>
              </div>
              <div className="absolute bottom-4 right-4 bg-black/70 px-3 py-1 rounded text-white text-xs font-bold">
                45:20
              </div>
            </div>
            <div className="p-8 flex flex-col justify-center">
              <div className="flex items-center space-x-2 mb-4">
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-bold uppercase tracking-wide">Latest Message</span>
                <span className="text-gray-400 text-sm">{featuredSermon.date}</span>
              </div>
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">{featuredSermon.title}</h2>
              <p className="text-gray-600 mb-6 line-clamp-3">{featuredSermon.description}</p>
              
              <div className="flex items-center mt-auto">
                <div className="h-10 w-10 rounded-full bg-gray-200 overflow-hidden mr-3">
                  {/* Placeholder avatar */}
                  <span className="material-symbols-outlined w-full h-full flex items-center justify-center text-gray-400 bg-gray-100">person</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{featuredSermon.speaker}</p>
                  <p className="text-xs text-primary-600">{featuredSermon.series} Series</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div className="flex space-x-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
            {allSeries.map(series => (
              <button
                key={series}
                onClick={() => setSelectedSeries(series)}
                className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                  selectedSeries === series 
                    ? 'bg-secondary-600 text-white shadow-md' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {series}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
            <input 
              type="text" 
              placeholder="Search sermons..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSermons.map((sermon) => (
            <div key={sermon.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={sermon.thumbnail} 
                  alt={sermon.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="material-symbols-outlined text-white text-4xl drop-shadow-lg">play_circle</span>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded font-medium">
                    {sermon.series}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs text-gray-500 mb-2 flex items-center">
                  <span className="material-symbols-outlined text-sm mr-1">calendar_today</span>
                  {sermon.date}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-primary-700 transition-colors">{sermon.title}</h3>
                <p className="text-gray-500 text-sm mb-4">{sermon.speaker}</p>
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <button className="text-primary-600 font-semibold text-sm flex items-center hover:text-primary-800">
                    <span className="material-symbols-outlined text-lg mr-1">play_arrow</span> Watch
                  </button>
                  <button className="text-gray-500 font-semibold text-sm flex items-center hover:text-accent-600">
                    <span className="material-symbols-outlined text-lg mr-1">headphones</span> Listen
                  </button>
                  <button className="text-gray-400 hover:text-gray-600">
                    <span className="material-symbols-outlined">share</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

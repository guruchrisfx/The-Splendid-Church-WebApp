
import React from 'react';
import { MINISTRIES } from '../constants';

export const Ministries: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center fixed-bg"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")' }}
        >
          <div className="absolute inset-0 bg-primary-900/80 mix-blend-multiply"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
          <span className="text-accent-400 font-bold tracking-widest uppercase mb-4 block">Get Involved</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Our Ministries</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            There is a place for you here. Discover how you can serve, grow, and connect with the community.
          </p>
        </div>
      </div>

      {/* Intro Text */}
      <div className="py-20 px-4 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Serving the Body of Christ</h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          At The Splendid Church, we believe that every member is a minister. We have designed our ministries to help you discover your gifts and use them to serve God and others. Whether you are gifted in teaching, music, hospitality, or administration, there is a place for you to make a difference.
        </p>
      </div>

      {/* Ministry List - Alternating Layout */}
      <div className="pb-20">
        {MINISTRIES.map((ministry, index) => (
          <div key={ministry.id} className={`py-16 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`flex flex-col md:flex-row items-center gap-12 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Image Side */}
                <div className="w-full md:w-1/2">
                  <div className="relative group">
                    <div className={`absolute inset-0 bg-gradient-to-tr ${index % 2 === 0 ? 'from-primary-600 to-secondary-500' : 'from-accent-500 to-secondary-600'} rounded-2xl transform translate-x-3 translate-y-3 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform`}></div>
                    <img 
                      src={ministry.image} 
                      alt={ministry.name} 
                      className="relative rounded-2xl shadow-lg w-full h-[400px] object-cover z-10"
                    />
                  </div>
                </div>

                {/* Content Side */}
                <div className="w-full md:w-1/2 text-center md:text-left">
                  <div className="inline-flex items-center justify-center p-3 bg-white rounded-xl shadow-md mb-6">
                    <span className="material-symbols-outlined text-3xl text-primary-600">
                      {ministry.name.includes('Kids') ? 'child_care' : ministry.name.includes('Worship') ? 'music_note' : 'public'}
                    </span>
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-gray-900 mb-4">{ministry.name}</h3>
                  <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                    {ministry.description}
                  </p>
                  
                  <div className="bg-white p-4 rounded-lg border-l-4 border-accent-500 shadow-sm mb-8 inline-block md:block text-left">
                    <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-1">Leader</h4>
                    <p className="text-gray-700">{ministry.leader}</p>
                  </div>

                  <button className="px-8 py-3 bg-primary-600 text-white rounded-full font-bold hover:bg-primary-700 transition-all transform hover:-translate-y-1 shadow-md">
                    Join Team
                  </button>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="bg-dark-900 py-20 px-4 text-center">
        <h2 className="text-3xl font-serif font-bold text-white mb-6">Not sure where to serve?</h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
          Take our spiritual gifts assessment or talk to a pastor to find your perfect fit in the body of Christ.
        </p>
        <button className="px-8 py-4 bg-secondary-600 text-white rounded-lg font-bold hover:bg-secondary-700 transition-colors">
          Contact a Pastor
        </button>
      </div>
    </div>
  );
};

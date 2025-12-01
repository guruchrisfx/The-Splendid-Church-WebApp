
import React from 'react';
import { LEADERSHIP } from '../constants';

export const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-primary-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-900 mb-6">Our Story</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            The Splendid Church exists to bring the splendor of God's love to a broken world. We are a community of believers united by grace and driven by a mission to serve.
          </p>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: 'Grace', desc: 'We lead with radical grace because we have received it freely.', icon: 'favorite' },
            { title: 'Truth', desc: 'We stand firmly on the word of God as our ultimate authority.', icon: 'menu_book' },
            { title: 'Community', desc: 'We are better together, growing in authentic relationships.', icon: 'diversity_3' },
            { title: 'Service', desc: 'We serve our city and the world with the hands and feet of Jesus.', icon: 'volunteer_activism' }
          ].map((value, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-primary-200 transition-all text-center group">
              <div className="h-16 w-16 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-3xl">{value.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-500 leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* History Split Section */}
      <div className="bg-dark-900 text-white py-20 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-900/20 skew-x-12 transform origin-top"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-accent-500 font-bold tracking-widest uppercase mb-2 block">Since 1985</span>
              <h2 className="text-4xl font-serif font-bold mb-6">A Legacy of Faith</h2>
              <p className="text-gray-400 mb-6 text-lg leading-relaxed">
                Founded in a small living room with just three families, The Splendid Church has grown into a vibrant community impacting thousands of lives. Our journey has been marked by miracles, perseverance, and an unwavering commitment to the Gospel.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Today, we continue to build on that foundation, looking forward to a future where every person in our city has the opportunity to experience the love of Christ.
              </p>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-secondary-500/30 rounded-2xl transform rotate-2"></div>
              <img 
                src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                alt="Church History" 
                className="relative rounded-xl shadow-2xl w-full" 
              />
            </div>
          </div>
        </div>
      </div>

      {/* Leadership Team */}
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Our Leadership</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Meet the dedicated team serving our community.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {LEADERSHIP.map((leader) => (
            <div key={leader.id} className="flex flex-col sm:flex-row items-center sm:items-start gap-6 bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100">
              <div className="w-32 h-32 flex-shrink-0">
                <img 
                  src={leader.image} 
                  alt={leader.name} 
                  className="w-full h-full object-cover rounded-full border-4 border-primary-100"
                />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-xl font-bold text-primary-900">{leader.name}</h3>
                <p className="text-secondary-600 font-medium mb-3">{leader.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{leader.bio}</p>
                <div className="mt-4 flex space-x-3 justify-center sm:justify-start">
                  <a href="#" className="text-gray-400 hover:text-primary-600"><span className="material-symbols-outlined">mail</span></a>
                  <a href="#" className="text-gray-400 hover:text-primary-600"><i className="fab fa-twitter"></i></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

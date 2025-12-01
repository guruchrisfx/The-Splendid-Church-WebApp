
import React from 'react';

export const Contact: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-primary-900 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Get in Touch</h1>
          <p className="text-primary-200">We'd love to hear from you.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 pb-20">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Contact Info Sidebar */}
          <div className="bg-primary-800 text-white p-10 lg:w-2/5 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute bottom-0 right-0 opacity-10 transform translate-x-10 translate-y-10">
               <span className="material-symbols-outlined text-[200px]">church</span>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-2xl font-serif font-bold mb-8">Contact Information</h3>
              <ul className="space-y-8">
                <li className="flex items-start">
                  <span className="material-symbols-outlined text-secondary-400 text-2xl mr-4 mt-1">location_on</span>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Our Location</h4>
                    <p className="text-primary-100 leading-relaxed">1234 Faith Avenue<br/>City of Grace, ST 54321</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="material-symbols-outlined text-secondary-400 text-2xl mr-4 mt-1">call</span>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone</h4>
                    <p className="text-primary-100">(555) 123-4567</p>
                    <p className="text-primary-200 text-sm mt-1">Mon-Fri, 9am - 5pm</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="material-symbols-outlined text-secondary-400 text-2xl mr-4 mt-1">mail</span>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email</h4>
                    <p className="text-primary-100">hello@splendidchurch.org</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="relative z-10 mt-12">
              <h4 className="font-bold mb-4 text-primary-200 uppercase tracking-wider text-sm">Follow Us</h4>
              <div className="flex space-x-4">
                {['facebook', 'twitter', 'instagram', 'youtube'].map(social => (
                  <button key={social} className="h-10 w-10 rounded-full bg-white/10 hover:bg-secondary-500 flex items-center justify-center transition-colors">
                    <span className="capitalize text-xs">{social[0]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="p-10 lg:w-3/5">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <select className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all">
                  <option>General Inquiry</option>
                  <option>Prayer Request</option>
                  <option>Pastoral Care</option>
                  <option>Volunteering</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all"></textarea>
              </div>

              <button type="button" className="w-full md:w-auto px-8 py-3 bg-secondary-600 hover:bg-secondary-700 text-white font-bold rounded-lg shadow-md transition-transform active:scale-95">
                Send Message
              </button>
            </form>
          </div>

        </div>

        {/* Mock Map */}
        <div className="mt-8 h-96 w-full rounded-2xl bg-gray-200 overflow-hidden shadow-inner relative">
           <img 
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
            className="w-full h-full object-cover opacity-50 grayscale"
            alt="Map Background"
           />
           <div className="absolute inset-0 flex items-center justify-center">
             <div className="bg-white px-6 py-4 rounded-lg shadow-lg text-center">
               <p className="font-bold text-gray-500 mb-2">Map Integration</p>
               <p className="text-xs text-gray-400">Google Maps / Mapbox would render here</p>
               <span className="material-symbols-outlined text-secondary-500 text-4xl mt-2 animate-bounce">location_on</span>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';

export const Give: React.FC = () => {
  const [amount, setAmount] = useState<string>('');
  const [frequency, setFrequency] = useState('One-Time');

  const presetAmounts = ['50', '100', '250', '500'];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-primary-800 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Giving</h1>
        <p className="text-primary-100 max-w-2xl mx-auto text-lg">
          "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver." — 2 Corinthians 9:7
        </p>
      </div>

      <div className="max-w-2xl mx-auto -mt-10 px-4 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Make a Donation</h3>
            
            {/* Frequency Toggle */}
            <div className="flex bg-gray-100 p-1 rounded-lg mb-8">
              {['One-Time', 'Weekly', 'Monthly'].map((freq) => (
                <button
                  key={freq}
                  onClick={() => setFrequency(freq)}
                  className={`flex-1 py-2 rounded-md text-sm font-semibold transition-all ${
                    frequency === freq ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {freq}
                </button>
              ))}
            </div>

            {/* Amount Selection */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-3">Select Amount</label>
              <div className="grid grid-cols-4 gap-3 mb-4">
                {presetAmounts.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setAmount(preset)}
                    className={`py-3 rounded-lg border-2 font-bold transition-all ${
                      amount === preset 
                        ? 'border-primary-500 bg-primary-50 text-primary-700' 
                        : 'border-gray-200 text-gray-600 hover:border-primary-300'
                    }`}
                  >
                    ${preset}
                  </button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter custom amount"
                  className="w-full pl-8 pr-4 py-3 rounded-lg border-gray-300 focus:ring-primary-500 focus:border-primary-500 bg-gray-50 text-lg font-semibold"
                />
              </div>
            </div>

            {/* Fund Selection */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-3">Fund</label>
              <select className="w-full p-3 rounded-lg border-gray-300 focus:ring-primary-500 focus:border-primary-500 bg-gray-50">
                <option>Tithes & Offerings</option>
                <option>Missions</option>
                <option>Building Fund</option>
                <option>Youth Ministry</option>
              </select>
            </div>

            <button className="w-full py-4 bg-secondary-600 hover:bg-secondary-700 text-white rounded-xl font-bold text-lg shadow-lg transform transition-transform active:scale-95">
              Next: Payment Details
            </button>

            <div className="mt-6 flex items-center justify-center text-gray-400 text-xs">
              <span className="material-symbols-outlined text-sm mr-1">lock</span>
              Secure 256-bit SSL Encryption
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

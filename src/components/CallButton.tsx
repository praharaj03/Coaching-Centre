'use client';

import { useState } from 'react';

export default function CallButton() {
  const [showPhone, setShowPhone] = useState(false);
  const phoneNumber = '+91 9876543210';

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(phoneNumber);
      alert('Phone number copied!');
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      <div className={`transition-all duration-300 ${showPhone ? 'mb-4' : ''}`}>
        {showPhone && (
          <div className="glass-effect rounded-2xl p-4 mb-4 animate-float">
            <div className="flex items-center space-x-3">
              <span className="font-semibold">{phoneNumber}</span>
              <button
                onClick={copyToClipboard}
                className="px-3 py-1 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm hover:from-green-600 hover:to-emerald-600 transition-all duration-300"
              >
                Copy
              </button>
            </div>
          </div>
        )}
      </div>
      
      <button
        onClick={() => setShowPhone(!showPhone)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-110 flex items-center justify-center"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
      </button>
    </div>
  );
}
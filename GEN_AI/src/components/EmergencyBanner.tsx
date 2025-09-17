import React, { useState } from 'react';
import { Phone, X } from 'lucide-react';

export function EmergencyBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="emergency-banner py-3 px-6 relative">
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <Phone className="w-5 h-5 text-red-600 pulse-calm" />
          <span className="text-red-800 font-medium">
            <strong>🚨 Emergency:</strong> If you're having thoughts of self-harm, call immediately:
          </span>
          <div className="flex gap-4 font-semibold">
            <a 
              href="tel:+919152987821" 
              className="text-red-700 hover:text-red-900 underline decoration-2 underline-offset-2 transition-colors"
            >
              📞 +91 9152987821 (AASRA)
            </a>
            <a 
              href="tel:+918376804102" 
              className="text-red-700 hover:text-red-900 underline decoration-2 underline-offset-2 transition-colors"
            >
              📞 +91 8376804102 (Vandrevala)
            </a>
          </div>
        </div>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 hover:bg-red-200 rounded-full p-2 transition-colors"
        aria-label="Close emergency banner"
      >
        <X className="w-4 h-4 text-red-600" />
      </button>
    </div>
  );
}
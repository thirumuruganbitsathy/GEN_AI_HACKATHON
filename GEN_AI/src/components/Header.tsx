import React from 'react';
import { Heart, Shield, Clock } from 'lucide-react';

export function Header() {
  return (
    <header className="glass-effect-strong border-b border-sky-100/50 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-r from-sky-400 to-cyan-400 rounded-xl shadow-lg floating">
              <Heart className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl text-gradient-primary">SafeSpace</h1>
              <p className="text-gray-600">Mental Health Support Platform</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-gray-700">
            <div className="safe-indicator">
              <Shield className="w-5 h-5 text-sky-600" />
              <span className="font-medium">Anonymous & Secure</span>
            </div>
            <div className="safe-indicator">
              <Clock className="w-5 h-5 text-sky-600" />
              <span className="font-medium">24/7 Available</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
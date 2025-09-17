import React, { useState, useEffect, useRef } from 'react';
import { ChatInterface } from './components/ChatInterface';
import { ResourcesSection } from './components/ResourcesSection';
import { Header } from './components/Header';
import { Heart, MessageCircle, Shield } from 'lucide-react';

export default function App() {
  const [showResources, setShowResources] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-calm relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-sky-200/20 rounded-full blur-3xl floating"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-cyan-200/20 rounded-full blur-3xl floating" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-emerald-200/20 rounded-full blur-3xl floating" style={{animationDelay: '4s'}}></div>
      </div>
      
      <Header />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-8">
            <div className="p-6 bg-white/60 backdrop-blur-sm rounded-full shadow-lg icon-bounce">
              <Heart className="w-10 h-10 text-sky-600" />
            </div>
          </div>
          <h1 className="text-5xl lg:text-6xl mb-6 text-gradient-primary leading-tight">
            Your Voice, Our Support
          </h1>
          <p className="text-xl lg:text-2xl text-gray-700 max-w-3xl mx-auto mb-10 leading-relaxed">
            Share your thoughts safely and anonymously. Get empathetic support tailored for Indian youth.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-base text-gray-700 mb-12">
            <div className="safe-indicator">
              <Shield className="w-5 h-5 text-sky-600" />
              <span className="font-medium">100% Anonymous</span>
            </div>
            <div className="safe-indicator">
              <MessageCircle className="w-5 h-5 text-sky-600" />
              <span className="font-medium">AI-Powered Support</span>
            </div>
            <div className="safe-indicator">
              <Heart className="w-5 h-5 text-sky-600" />
              <span className="font-medium">Stigma-Free Zone</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto">
          {!showResources ? (
            <div className="card-mental-health overflow-hidden">
              <ChatInterface />
            </div>
          ) : (
            <div className="animate-in slide-in-from-bottom-4 duration-500">
              <ResourcesSection />
            </div>
          )}
          
          {/* Toggle Button */}
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setShowResources(!showResources)}
              className="btn-mental-health text-white text-lg relative"
            >
              {showResources ? 'Back to Chat' : 'View Resources'}
            </button>
          </div>
        </div>

        {/* Features Section */}
        <div className="max-w-6xl mx-auto mt-20 grid md:grid-cols-3 gap-8">
          <div className="card-mental-health text-center p-8">
            <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-sky-600" />
            </div>
            <h3 className="text-xl mb-4 text-gray-800">Complete Privacy</h3>
            <p className="text-gray-600">Your conversations are completely anonymous. No login required, no data tracking.</p>
          </div>
          
          <div className="card-mental-health text-center p-8">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-xl mb-4 text-gray-800">Culturally Aware</h3>
            <p className="text-gray-600">Support tailored to Indian family dynamics, academic pressures, and social expectations.</p>
          </div>
          
          <div className="card-mental-health text-center p-8">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <MessageCircle className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="text-xl mb-4 text-gray-800">24/7 Available</h3>
            <p className="text-gray-600">Get support whenever you need it. AI-powered responses with human empathy.</p>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-20 space-y-4">
          <div className="glass-effect-strong rounded-2xl p-8 max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-4">
              This platform is designed for support and guidance. For emergencies, please contact professional help immediately.
            </p>
            <p className="text-gray-600">
              Made with <span className="text-red-500 text-gradient-warm">❤️</span> for Indian youth mental health awareness
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
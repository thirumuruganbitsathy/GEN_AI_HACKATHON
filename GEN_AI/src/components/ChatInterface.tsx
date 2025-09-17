import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, ChevronDown } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
  sentiment?: 'positive' | 'negative' | 'neutral';
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hello! I'm here to listen and support you. Please feel free to share whatever is on your mind. This is a safe, anonymous space where you can express yourself freely.",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = (force = false) => {
    if (!messagesContainerRef.current) return;
    
    const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
    const isNearBottom = scrollHeight - scrollTop - clientHeight < 150;
    
    if (force || isNearBottom) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (!messagesContainerRef.current) return;
    
    const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
    const isNearBottom = scrollHeight - scrollTop - clientHeight < 150;
    
    setShowScrollButton(!isNearBottom);
  };

  useEffect(() => {
    // Delay scroll to allow for message rendering
    const timeoutId = setTimeout(() => scrollToBottom(), 100);
    return () => clearTimeout(timeoutId);
  }, [messages]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const generateEmpathethicResponse = async (userMessage: string): Promise<string> => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-bc164e87/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({
          message: userMessage,
          sessionId: sessionId
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Update session ID if it was newly created
      if (data.sessionId && !sessionId) {
        setSessionId(data.sessionId);
      }

      // Track analytics (anonymized)
      try {
        await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-bc164e87/analytics`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({
            event: 'message_sent',
            data: {
              messageLength: userMessage.length,
              hasHindiText: /[\u0900-\u097F]/.test(userMessage)
            }
          })
        });
      } catch (analyticsError) {
        console.warn('Analytics tracking failed:', analyticsError);
      }

      return data.response || data.fallbackResponse || "I'm here to listen and support you.";
    } catch (error) {
      console.error('AI response error:', error);
      
      // Fallback to local responses if server is unavailable
      return getFallbackResponse(userMessage);
    }
  };

  const getFallbackResponse = (userMessage: string): string => {
    const lowercaseMessage = userMessage.toLowerCase();
    
    // Crisis detection - highest priority
    const crisisKeywords = ['suicide', 'kill myself', 'end it all', 'no point', 'better off dead', 'want to die', 'harm myself'];
    if (crisisKeywords.some(keyword => lowercaseMessage.includes(keyword))) {
      return "I'm very concerned about what you've shared. Please reach out for immediate help: AASRA at +91 9152987821 (24/7) or Vandrevala Foundation at +91 8376804102. Your life has value and there are people who want to help you. Your life is important.";
    }

    // Casual conversation detection - check for non-mental health topics first
    const casualKeywords = [
      'food', 'eat', 'eating', 'recipe', 'cook', 'cooking', 'meal', 'breakfast', 'lunch', 'dinner',
      'chicken', 'rice', 'healthy', 'nutrition', 'diet', 'exercise', 'workout', 'fitness',
      'weather', 'movie', 'music', 'book', 'game', 'sport', 'travel', 'hobby',
      'good morning', 'good evening', 'how are you', 'hello', 'hi', 'thanks', 'thank you'
    ];

    const greetingKeywords = ['hello', 'hi', 'hey', 'good morning', 'good evening', 'how are you'];
    const foodHealthKeywords = ['food', 'eat', 'eating', 'healthy', 'nutrition', 'diet', 'chicken', 'rice', 'meal'];
    const generalPositiveKeywords = ['good', 'great', 'happy', 'excited', 'wonderful', 'amazing', 'nice'];

    // Check for greetings
    if (greetingKeywords.some(keyword => lowercaseMessage.includes(keyword))) {
      return "Hello! I'm glad you're here. How are you feeling today? Whether you want to share something that's bothering you or just have a casual chat, I'm here to listen and support you.";
    }

    // Check for food/health related casual conversation
    if (foodHealthKeywords.some(keyword => lowercaseMessage.includes(keyword)) && 
        !lowercaseMessage.includes('problem') && !lowercaseMessage.includes('issue') &&
        !lowercaseMessage.includes('worried') && !lowercaseMessage.includes('concern')) {
      return "That sounds like a great healthy choice! Taking care of your physical health with good nutrition is really important. Chicken and rice can be a nutritious combination. Are you trying to maintain a healthy lifestyle or working towards any specific health goals?";
    }

    // Check for positive casual topics
    if (generalPositiveKeywords.some(keyword => lowercaseMessage.includes(keyword)) && 
        !lowercaseMessage.includes('not') && !lowercaseMessage.includes('don\'t') &&
        lowercaseMessage.length < 100) {
      return "I'm happy to hear something positive! It's wonderful when we can appreciate the good things in life. Feel free to share more about what's making you feel good, or if there's anything else on your mind that you'd like to talk about.";
    }

    // Now check for mental health keywords
    const stressKeywords = ['stress', 'pressure', 'overwhelmed', 'burden', 'too much', 'can\'t handle', 'exhausted'];
    const anxietyKeywords = ['anxiety', 'worried', 'fear', 'panic', 'nervous', 'scared', 'anxious'];
    const depressionKeywords = ['sad', 'empty', 'hopeless', 'worthless', 'alone', 'depressed', 'down', 'low'];
    const familyKeywords = ['family', 'parents', 'mama', 'papa', 'brother', 'sister', 'relatives'];
    const studyKeywords = ['study', 'exam', 'college', 'marks', 'grade', 'career', 'job'];

    if (stressKeywords.some(keyword => lowercaseMessage.includes(keyword))) {
      return "I hear that you're feeling overwhelmed right now. It's completely normal to feel stressed, especially with all the pressures young people face today. Remember, it's okay to take things one step at a time. Have you tried any breathing exercises? Sometimes just 5 minutes of deep breathing can help. You are not alone.";
    } else if (anxietyKeywords.some(keyword => lowercaseMessage.includes(keyword))) {
      return "Anxiety can feel really scary, but I want you to know that what you're experiencing is valid and you're not alone. Many young people in India face similar challenges. Try grounding yourself by naming 5 things you can see, 4 things you can touch, 3 things you can hear. This can help bring you back to the present moment.";
    } else if (depressionKeywords.some(keyword => lowercaseMessage.includes(keyword))) {
      return "I'm really glad you shared this with me. Feeling sad or empty is incredibly difficult, but reaching out shows your strength. These feelings are temporary, even when they don't feel like it. You matter, and your life has value. Consider talking to a counselor or calling a helpline when you're ready. Better days will come.";
    } else if (familyKeywords.some(keyword => lowercaseMessage.includes(keyword)) && 
               (lowercaseMessage.includes('problem') || lowercaseMessage.includes('issue') || 
                lowercaseMessage.includes('fight') || lowercaseMessage.includes('conflict'))) {
      return "Family relationships can be really complex, especially when there are generational differences or cultural expectations. It's okay to feel frustrated or misunderstood. Remember that your feelings are valid, and it might help to try communicating your perspective calmly when the time feels right. Sometimes families need time to understand each other better.";
    } else if (studyKeywords.some(keyword => lowercaseMessage.includes(keyword)) && 
               (lowercaseMessage.includes('pressure') || lowercaseMessage.includes('stress') ||
                lowercaseMessage.includes('difficult') || lowercaseMessage.includes('hard'))) {
      return "Academic pressure is incredibly common among Indian youth, and I understand how overwhelming it can feel. Your worth isn't determined by your grades or career path. It's important to find balance - take breaks, pursue hobbies, and remember that there are many different paths to success. Your mental health is more important than marks.";
    } else if (casualKeywords.some(keyword => lowercaseMessage.includes(keyword))) {
      // For other casual topics not specifically handled above
      return "Thanks for sharing! I'm here to chat about whatever's on your mind. Whether it's something casual like this or if you want to talk about anything that's bothering you, I'm here to listen and support you.";
    } else {
      // Only assume mental health concern if no casual indicators found
      return "Thank you for reaching out. I'm here to listen and support you. Whether you want to share something that's weighing on your mind or just need someone to talk to, this is a safe space for you. What would you like to talk about today?";
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await generateEmpathethicResponse(inputMessage);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error generating response:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "I'm sorry, I'm having trouble responding right now. Please know that your feelings are valid and important. Consider reaching out to a trusted friend, family member, or counselor.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-[700px]">
      {/* Chat Header */}
      <div className="p-8 border-b border-sky-100/50 bg-gradient-to-r from-sky-50/50 to-cyan-50/50 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-r from-sky-400 to-cyan-400 rounded-full shadow-lg">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl text-gray-800">AI Companion</h3>
            <p className="text-gray-600 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Here to listen and support you
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar bg-gradient-to-b from-white/50 to-sky-50/30 relative"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-4 ${message.isUser ? 'justify-end' : 'justify-start'}`}
          >
            {!message.isUser && (
              <div className="p-2 bg-gradient-to-r from-sky-400 to-cyan-400 rounded-full self-start shadow-md">
                <Bot className="w-5 h-5 text-white" />
              </div>
            )}
            <div
              className={message.isUser ? 'chat-bubble-user' : 'chat-bubble-ai'}
            >
              <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
              <p className={`text-xs mt-3 opacity-70 ${message.isUser ? 'text-sky-100' : 'text-gray-500'}`}>
                {message.timestamp.toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </p>
            </div>
            {message.isUser && (
              <div className="p-2 bg-gradient-to-r from-gray-400 to-gray-500 rounded-full self-start shadow-md">
                <User className="w-5 h-5 text-white" />
              </div>
            )}
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-4 justify-start">
            <div className="p-2 bg-gradient-to-r from-sky-400 to-cyan-400 rounded-full shadow-md">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="chat-bubble-ai">
              <div className="flex items-center gap-3">
                <div className="loading-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="text-gray-600">Thinking...</span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
        
        {/* Scroll to bottom button */}
        {showScrollButton && (
          <button
            onClick={() => scrollToBottom(true)}
            className="absolute bottom-4 right-4 p-3 bg-sky-500 text-white rounded-full shadow-lg hover:bg-sky-600 transition-all duration-300 hover:scale-110"
            aria-label="Scroll to bottom"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Input Area */}
      <div className="p-8 border-t border-sky-100/50 bg-white/80 backdrop-blur-sm">
        <div className="flex gap-4">
          <textarea
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Share what's on your mind... Express yourself freely"
            className="input-mental-health flex-1 resize-none"
            rows={2}
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isLoading}
            className="px-8 py-4 bg-gradient-to-r from-sky-500 to-cyan-500 text-white rounded-2xl hover:from-sky-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 self-end shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
        <div className="mt-4 p-4 bg-yellow-50/80 border border-yellow-200/50 rounded-xl">
          <p className="text-sm text-yellow-800 text-center">
            💫 <strong>Safe Space:</strong> This is an AI assistant for support. For emergencies, please contact professional help immediately.
          </p>
        </div>
      </div>
    </div>
  );
}
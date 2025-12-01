
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { CHURCH_NAME, EVENTS, MINISTRIES, SERMONS, LEADERSHIP } from '../constants';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: `Welcome to ${CHURCH_NAME}! How can I help you today?` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatSession, setChatSession] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  useEffect(() => {
    const initChat = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        // Prepare context data for the model
        const contextData = `
          Church Name: ${CHURCH_NAME}
          Service Times: Sunday 9:00 AM & 11:00 AM, Wednesday 7:00 PM
          Location: 1234 Faith Avenue, City of Grace, ST 54321
          Contact: (555) 123-4567, hello@splendidchurch.org
          
          Upcoming Events: ${JSON.stringify(EVENTS.map(e => `${e.title} on ${e.date} (${e.category})`))}
          Recent Sermons: ${JSON.stringify(SERMONS.map(s => `${s.title} by ${s.speaker}`))}
          Ministries: ${JSON.stringify(MINISTRIES.map(m => m.name))}
          Leadership: ${JSON.stringify(LEADERSHIP.map(l => `${l.name} (${l.role})`))}
        `;

        const systemInstruction = `You are a warm, empathetic, and helpful AI ministry assistant for ${CHURCH_NAME}. 
        Use the following context to answer visitor questions accurately: ${contextData}.
        
        Guidelines:
        1. Tone: Welcoming, encouraging, and respectful.
        2. If asked about belief or theology, provide standard evangelical Christian responses but keep them brief and invite them to speak to a pastor for deep concerns.
        3. If asked about something not in the data (like specific counseling availability times), encourage them to use the Contact page or call the office.
        4. Keep answers concise (under 3 sentences) unless asked for elaboration.
        `;

        const chat = ai.chats.create({
          model: 'gemini-3-pro-preview',
          config: {
            systemInstruction,
          }
        });
        setChatSession(chat);
      } catch (error) {
        console.error("Failed to initialize chat", error);
      }
    };
    
    initChat();
  }, []);

  const handleSend = async () => {
    if (!input.trim() || !chatSession) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const result = await chatSession.sendMessage({ message: userMsg });
      setMessages(prev => [...prev, { role: 'model', text: result.text }]);
    } catch (error) {
      console.error("Chat error", error);
      setMessages(prev => [...prev, { role: 'model', text: "I apologize, but I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 hover:scale-105 transition-all flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 animate-slide-up"
        aria-label="Toggle chat"
      >
        <span className="material-symbols-outlined text-2xl">
          {isOpen ? 'close' : 'voice_chat'}
        </span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[600px] animate-slide-up origin-bottom-right">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 p-4 flex items-center justify-between">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-white/20 rounded-full flex items-center justify-center mr-3 backdrop-blur-sm">
                <span className="material-symbols-outlined text-white text-sm">smart_toy</span>
              </div>
              <div>
                <h3 className="text-white font-serif font-bold text-sm tracking-wide">Ministry Assistant</h3>
                <p className="text-primary-100 text-xs flex items-center opacity-90">
                  <span className="h-1.5 w-1.5 bg-green-400 rounded-full mr-1.5 shadow-[0_0_5px_rgba(74,222,128,0.5)]"></span> 
                  Online
                </p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4 h-80">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-primary-600 text-white rounded-br-none' 
                      : 'bg-white text-gray-700 border border-gray-100 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl rounded-bl-none shadow-sm border border-gray-100">
                  <div className="flex space-x-1.5">
                    <div className="h-1.5 w-1.5 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                    <div className="h-1.5 w-1.5 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="h-1.5 w-1.5 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about service times..."
                className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-full focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm outline-none transition-all placeholder-gray-400 text-gray-700"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="p-2.5 bg-secondary-500 text-white rounded-full hover:bg-secondary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md transform active:scale-95"
              >
                <span className="material-symbols-outlined text-sm">send</span>
              </button>
            </div>
            <div className="text-center mt-2.5">
               <p className="text-[10px] font-medium text-gray-400 tracking-wide uppercase">Powered by Gemini AI</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

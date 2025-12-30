
import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { getVohumanWisdom } from '../services/geminiService';

export const HistoryChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    const botResponse = await getVohumanWisdom(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-24 right-6 z-40">
      {isOpen ? (
        <div className="bg-white border-2 border-black w-80 max-w-[90vw] shadow-2xl flex flex-col h-96">
          <div className="bg-black text-white p-3 flex justify-between items-center">
            <h3 className="heading-font text-lg">Heritage Guide</h3>
            <button onClick={() => setIsOpen(false)}><X size={20}/></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 hide-scrollbar text-sm">
            <div className="bg-gray-100 p-2 rounded-sm border border-gray-200">
              Welcome to Vohuman. Ask me about our legendary history.
            </div>
            {messages.map((m, i) => (
              <div key={i} className={`p-2 rounded-sm border ${m.role === 'user' ? 'bg-white border-black text-right ml-8' : 'bg-gray-50 border-gray-300 mr-8'}`}>
                {m.text}
              </div>
            ))}
            {loading && <div className="animate-pulse text-xs text-gray-500 italic">Brewing a response...</div>}
          </div>
          <div className="p-2 border-t border-black flex">
            <input 
              className="flex-1 outline-none text-sm px-2"
              placeholder="Type here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend} className="p-1"><Send size={18} /></button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-black text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg border-2 border-white hover:scale-105 transition-transform"
        >
          <MessageSquare size={24} />
        </button>
      )}
    </div>
  );
};

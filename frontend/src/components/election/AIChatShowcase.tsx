"use client";

import { motion } from "framer-motion";
import { User, Bot, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

const FAQ_DATA: Record<string, string> = {
  "nearest voting booth": "To find your nearest polling station, visit the ECI Voter Portal (voters.eci.gov.in) and use the 'Know Your Polling Station' tool. You'll need your EPIC number or search by your details.",
  "documents": "You can vote using your Voter ID (EPIC) card. If you don't have it, any of these 12 IDs work: Aadhaar Card, PAN Card, Driving License, Passport, or Bank Passbook with photo.",
  "register": "New voters can register online through the Voter Helpline App or at voters.eci.gov.in by filling Form 6.",
  "age": "Every Indian citizen who has attained the age of 18 years on the qualifying date is eligible to be registered as a voter.",
  "vote 2 times": "No, you cannot vote twice. In India, the 'One Person, One Vote' principle is strictly enforced. Attempting to vote multiple times is a punishable offense under the Representation of the People Act, 1951. Indelible ink is applied to your finger to prevent double voting.",
  "twice": "Voting more than once is illegal. Each citizen has only one vote per election cycle to ensure fair democracy.",
  "illegal": "Election integrity is paramount. Any attempt at fraudulent voting or impersonation is a serious legal offense with potential jail time.",
};

export const AIChatShowcase = () => {
  const [messages, setMessages] = useState<{role: 'user'|'bot', text: string}[]>([
    { role: 'user', text: "Can I vote 2 times?" }
  ]);
  const [isTyping, setIsTyping] = useState(true);
  const [inputValue, setInputValue] = useState("");

  const getBotResponse = (input: string) => {
    const query = input.toLowerCase();
    for (const key in FAQ_DATA) {
      if (query.includes(key)) return FAQ_DATA[key];
    }
    return "That's an important question! For election integrity, always follow official guidelines. You can check the ECI portal at voters.eci.gov.in for all legal regulations regarding voting.";
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        role: 'bot',
        text: FAQ_DATA["vote 2 times"]
      }]);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    const userMsg = inputValue;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInputValue("");
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        role: 'bot',
        text: getBotResponse(userMsg)
      }]);
    }, 1500);
  };

  return (
    <div className="w-full max-w-lg mx-auto p-1 rounded-[32px] bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 shadow-2xl overflow-hidden relative">
      <div className="absolute inset-0 bg-white/[0.02] backdrop-blur-3xl z-0 pointer-events-none" />
      <div className="relative z-10 p-6 space-y-6">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-orange-500 to-green-500 flex items-center justify-center">
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-white tracking-tight">Chunaav Sathi AI</h3>
            <p className="text-xs text-white/50">Verified Election Guidance</p>
          </div>
        </div>

        <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
          {messages.map((msg, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={i}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-slate-700' : 'bg-gradient-to-tr from-orange-500/20 to-green-500/20 border border-white/10'}`}>
                {msg.role === 'user' ? <User size={14} /> : <Bot size={14} className="text-green-400" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed max-w-[80%] ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white/5 border border-white/10 text-white/80 rounded-tl-none'}`}>
                {msg.text}
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-500/20 to-green-500/20 border border-white/10 flex items-center justify-center shrink-0">
                <Bot size={14} className="text-green-400" />
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 rounded-tl-none flex gap-1 items-center">
                <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" />
                <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{animationDelay: '0.2s'}} />
                <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{animationDelay: '0.4s'}} />
              </div>
            </motion.div>
          )}
        </div>

        <div className="pt-4 border-t border-white/10 flex gap-2">
          <input 
            type="text" 
            placeholder="Ask anything..." 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend();
            }}
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-400/50 text-white"
          />
          <button 
            onClick={handleSend}
            disabled={!inputValue.trim() || isTyping}
            className="px-6 py-3 bg-white text-slate-950 font-bold rounded-xl text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-200 transition-colors"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

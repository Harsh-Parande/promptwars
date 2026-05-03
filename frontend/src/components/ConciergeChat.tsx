"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, Sparkles, MessageCircle } from "lucide-react";
import { clsx } from "clsx";

type Message = {
  id: string;
  sender: "bot" | "user";
  text: string | React.ReactNode;
};

const predefinedQuestions = [
  "How to register for a Voter ID?",
  "What documents are valid for voting?",
  "How to find my polling booth?",
];

const botResponses: Record<string, React.ReactNode> = {
  "How to register for a Voter ID?": (
    <span>You can register online using <b>Form 6</b> on the <a href="https://voters.eci.gov.in/" target="_blank" className="text-chakra-blue-600 underline font-medium">Voter Service Portal</a> or the Voter Helpline App. You need a passport-size photo, age proof, and address proof.</span>
  ),
  "What documents are valid for voting?": (
    <span>Besides your EPIC (Voter ID), you can use 12 other documents including: Aadhaar Card, PAN Card, Driving License, Indian Passport, or MGNREGA Job Card.</span>
  ),
  "How to find my polling booth?": (
    <span>You can locate your booth by sending an SMS: <code>EPIC &lt;Space&gt; Voter ID No</code> to <b>1950</b>, or by searching your name on the <a href="https://electoralsearch.eci.gov.in/" target="_blank" className="text-chakra-blue-600 underline font-medium">Electoral Search Portal</a>.</span>
  ),
};

export default function ConciergeChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "bot",
      text: "Namaste! I am CivicGuide, your personal election concierge. How can I help you prepare for the Indian Elections today?",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (question: string) => {
    // Add user message
    const newMsg: Message = { id: Date.now().toString(), sender: "user", text: question };
    setMessages((prev) => [...prev, newMsg]);
    setIsTyping(true);

    // Simulate bot response delay
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text: botResponses[question] || "I'm sorry, I don't have information on that yet. Please check the official ECI website.",
        },
      ]);
    }, 1500);
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-8 glass-card rounded-3xl overflow-hidden border border-slate-200/60 shadow-lg flex flex-col h-[500px]">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 flex items-center gap-3 shrink-0">
        <div className="relative">
          <div className="bg-chakra-blue-500 p-2 rounded-full text-white">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-india-green-500 rounded-full border-2 border-white"></div>
        </div>
        <div>
          <h3 className="font-bold text-slate-800">CivicGuide Assistant</h3>
          <p className="text-xs text-slate-500 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-india-green-500 inline-block"></span> Online
          </p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={clsx(
                "flex gap-3 max-w-[85%]",
                msg.sender === "user" ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div className={clsx(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                msg.sender === "bot" ? "bg-chakra-blue-100 text-chakra-blue-600" : "bg-saffron-100 text-saffron-600"
              )}>
                {msg.sender === "bot" ? <Sparkles className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>
              <div className={clsx(
                "p-3 rounded-2xl text-sm leading-relaxed shadow-sm",
                msg.sender === "user" 
                  ? "bg-saffron-500 text-white rounded-tr-sm" 
                  : "bg-white text-slate-700 rounded-tl-sm border border-slate-100"
              )}>
                {msg.text}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3 max-w-[85%]"
            >
              <div className="w-8 h-8 rounded-full bg-chakra-blue-100 text-chakra-blue-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-100 rounded-tl-sm shadow-sm flex gap-1">
                <span className="w-2 h-2 rounded-full bg-slate-300 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                <span className="w-2 h-2 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: "0.4s" }}></span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions */}
      <div className="p-4 bg-white/80 border-t border-slate-100 shrink-0">
        <div className="flex flex-wrap gap-2 mb-3">
          {predefinedQuestions.map((q) => (
            <button
              key={q}
              onClick={() => handleSend(q)}
              disabled={isTyping}
              className="text-xs bg-slate-100 hover:bg-chakra-blue-50 text-slate-700 hover:text-chakra-blue-700 transition-colors py-1.5 px-3 rounded-full border border-slate-200 hover:border-chakra-blue-200 disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
        <div className="relative">
          <input
            type="text"
            disabled
            placeholder="Select a suggested question above..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-4 pr-12 text-sm text-slate-500 focus:outline-none focus:ring-2 focus:ring-chakra-blue-500/20 disabled:cursor-not-allowed"
          />
          <button disabled className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-slate-200 text-slate-400 rounded-lg">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

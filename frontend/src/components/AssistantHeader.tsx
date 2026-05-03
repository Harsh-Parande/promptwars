"use client";

import { motion } from "framer-motion";
import { Sparkles, MapPin } from "lucide-react";

export default function AssistantHeader() {
  return (
    <header className="sticky top-0 z-50 w-full px-4 py-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-5xl glass-card rounded-2xl flex items-center justify-between p-4 shadow-sm"
      >
        <div className="flex items-center gap-3">
          <div className="bg-saffron-100 p-2 rounded-xl text-saffron-600">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              CivicGuide
            </h1>
            <p className="text-xs font-medium text-slate-500">
              Indian Election Concierge
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm font-medium text-slate-600 bg-white/50 px-3 py-1.5 rounded-full border border-white/60">
          <MapPin className="w-4 h-4 text-india-green-600" />
          <span>Lok Sabha Elections</span>
        </div>
      </motion.div>
    </header>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, CheckCircle2, ChevronDown } from "lucide-react";
import { clsx } from "clsx";

const timelineEvents = [
  {
    id: 1,
    title: "Voter Registration",
    date: "Ongoing until Notification",
    description: "Enroll as a voter using Form 6 on the Voter Helpline App or NVSP portal. Ensure your name is on the electoral roll.",
    status: "active",
  },
  {
    id: 2,
    title: "Model Code of Conduct",
    date: "Announcement Date",
    description: "ECI announces election dates. Immediate enforcement of guidelines for political parties and candidates.",
    status: "upcoming",
  },
  {
    id: 3,
    title: "Filing Nominations",
    date: "Post Notification",
    description: "Candidates file their nomination papers and affidavits detailing assets and criminal records, if any.",
    status: "upcoming",
  },
  {
    id: 4,
    title: "Campaigning Period",
    date: "Until 48hrs before Polling",
    description: "Political parties and candidates campaign. It strictly ends 48 hours before the voting day (Silence Period).",
    status: "upcoming",
  },
  {
    id: 5,
    title: "Polling Day",
    date: "Election Date",
    description: "Go to your designated polling booth. Bring your Voter ID (EPIC) or any of the 12 approved identity documents.",
    status: "upcoming",
  },
  {
    id: 6,
    title: "Counting & Results",
    date: "Counting Day",
    description: "EVMs are opened in the presence of observers and candidates. The results are declared by the Returning Officer.",
    status: "upcoming",
  },
];

export default function InteractiveTimeline() {
  const [expandedId, setExpandedId] = useState<number | null>(1);

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 mb-12">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-slate-800">The Election Journey</h2>
        <p className="text-slate-500 mt-2">Understand the key milestones of the world's largest democracy.</p>
      </div>

      <div className="relative border-l-2 border-slate-200 ml-4 md:ml-6 space-y-6">
        {timelineEvents.map((event, index) => {
          const isExpanded = expandedId === event.id;
          const isActive = event.status === "active";

          return (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              key={event.id} 
              className="relative pl-6 md:pl-8 cursor-pointer group"
              onClick={() => setExpandedId(isExpanded ? null : event.id)}
            >
              {/* Timeline dot */}
              <div 
                className={clsx(
                  "absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 bg-white transition-colors duration-300",
                  isActive ? "border-saffron-500 shadow-[0_0_0_4px_rgba(249,115,22,0.2)]" : "border-slate-300 group-hover:border-saffron-400"
                )}
              />

              <div className={clsx(
                "glass-panel rounded-xl p-4 transition-all duration-300 border-l-4",
                isActive ? "border-l-saffron-500 shadow-md" : "border-l-transparent hover:shadow-sm"
              )}>
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                    {event.title}
                    {isActive && <CheckCircle2 className="w-4 h-4 text-india-green-500" />}
                  </h3>
                  <ChevronDown className={clsx(
                    "w-5 h-5 text-slate-400 transition-transform duration-300",
                    isExpanded ? "rotate-180" : ""
                  )} />
                </div>
                
                <div className="flex items-center gap-1.5 text-sm font-medium text-slate-500 mt-1 mb-2">
                  <Calendar className="w-4 h-4" />
                  {event.date}
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-slate-600 mt-3 pt-3 border-t border-slate-100 leading-relaxed text-sm">
                        {event.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

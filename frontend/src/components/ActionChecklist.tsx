"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { clsx } from "clsx";

const initialTasks = [
  { id: "eligibility", label: "Check age (18+) and citizenship status", completed: false },
  { id: "register", label: "Register on Voter Portal (Form 6)", completed: false },
  { id: "verify", label: "Verify name in the Electoral Roll", completed: false },
  { id: "epic", label: "Obtain EPIC (Voter ID) or valid ID proof", completed: false },
  { id: "booth", label: "Locate your assigned Polling Booth", completed: false },
];

export default function ActionChecklist() {
  const [tasks, setTasks] = useState(initialTasks);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const completedCount = tasks.filter((t) => t.completed).length;
    setProgress(Math.round((completedCount / tasks.length) * 100));
  }, [tasks]);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-8 glass-card rounded-3xl p-6 md:p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Your Readiness Checklist</h2>
          <p className="text-slate-500 text-sm mt-1">Complete these steps before Election Day.</p>
        </div>
        
        {/* Circular Progress */}
        <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-slate-100"
              strokeWidth="3"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="text-india-green-500 transition-all duration-1000 ease-out"
              strokeWidth="3"
              strokeDasharray={`${progress}, 100`}
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <div className="absolute text-sm font-bold text-slate-700">{progress}%</div>
        </div>
      </div>

      <div className="space-y-3">
        {tasks.map((task, index) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className={clsx(
              "group flex items-center gap-4 p-4 rounded-2xl cursor-pointer border transition-all duration-300",
              task.completed 
                ? "bg-india-green-50/50 border-india-green-200" 
                : "bg-white hover:border-saffron-300 border-slate-100 hover:shadow-sm"
            )}
          >
            <div className={clsx(
              "flex items-center justify-center w-6 h-6 rounded-full border-2 transition-colors duration-300 shrink-0",
              task.completed 
                ? "bg-india-green-500 border-india-green-500" 
                : "border-slate-300 group-hover:border-saffron-400"
            )}>
              {task.completed && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
            </div>
            
            <span className={clsx(
              "flex-1 font-medium transition-colors duration-300 select-none",
              task.completed ? "text-slate-400 line-through decoration-slate-300" : "text-slate-700 group-hover:text-slate-900"
            )}>
              {task.label}
            </span>
          </motion.div>
        ))}
      </div>

      {progress === 100 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-india-green-500 to-india-green-600 text-white flex items-center justify-between"
        >
          <div>
            <h4 className="font-bold">You are ready to vote!</h4>
            <p className="text-green-50 text-sm">Thank you for participating in democracy.</p>
          </div>
          <div className="bg-white/20 p-2 rounded-full">
            <Check className="w-6 h-6 text-white" />
          </div>
        </motion.div>
      )}
    </div>
  );
}

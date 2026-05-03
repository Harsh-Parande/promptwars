"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FloatingCardProps {
  /** Content to render inside the card. */
  children: React.ReactNode;
  /** Additional CSS classes. */
  className?: string;
  /** Animation delay in seconds (unused, kept for compatibility). */
  delay?: number;
  /** Optional click handler. */
  onClick?: () => void;
  /** Gradient accent color variant */
  accent?: "orange" | "green" | "blue" | "rose" | "amber";
}

const accentMap = {
  orange: "from-orange-500/15 to-amber-500/5 border-orange-500/20",
  green:  "from-green-500/15 to-emerald-500/5 border-green-500/20",
  blue:   "from-blue-500/15 to-cyan-500/5 border-blue-500/20",
  rose:   "from-rose-500/15 to-pink-500/5 border-rose-500/20",
  amber:  "from-amber-500/15 to-yellow-500/5 border-amber-500/20",
};

/**
 * Card that floats (translate up) only when the user hovers over it.
 */
export const FloatingCard = ({ children, className, delay = 0, onClick, accent = "orange" }: FloatingCardProps) => {
  return (
    <motion.article
      initial={{ y: 0 }}
      whileHover={{
        y: -12,
        scale: 1.03,
        boxShadow: "0 24px 48px rgba(0,0,0,0.45)",
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
      }}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter') onClick(); } : undefined}
      className={cn(
        "relative p-6 rounded-3xl border bg-[#1a1a1e] backdrop-blur-lg overflow-hidden",
        "transition-colors duration-300 focus-within:ring-2 focus-within:ring-white/30",
        onClick && "cursor-pointer",
        accentMap[accent],
        className
      )}
    >
      <div className={cn("absolute inset-0 bg-gradient-to-br pointer-events-none", accentMap[accent])} aria-hidden="true" />
      <div className="relative z-10">{children}</div>
    </motion.article>
  );
};

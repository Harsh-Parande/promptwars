"use client";

import { useState } from "react";
import { FloatingCard } from "@/components/ui/FloatingCard";
import { ElectionOrbit } from "@/components/election/ElectionOrbit";
import { AIChatShowcase } from "@/components/election/AIChatShowcase";
import { CursorTrail } from "@/components/ui/CursorTrail";
import {
  Vote, Users, Search, ClipboardList,
  Eye, EyeOff, ShieldCheck, UserPlus
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [reduceMotion, setReduceMotion] = useState(false);
  const [showIDs, setShowIDs] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [mythIndex, setMythIndex] = useState<number | null>(null);
  const [mythFlipped, setMythFlipped] = useState(false);
  const [showEligibility, setShowEligibility] = useState(false);
  const [eligibilityAge, setEligibilityAge] = useState<string>("");
  const [showVerification, setShowVerification] = useState(false);
  const [idNumber, setIdNumber] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [idError, setIdError] = useState("");

  // Verhoeff Algorithm for Aadhaar Validation
  const validateAadhaar = (aadhaar: string) => {
    if (aadhaar.length !== 12) return false;
    if (aadhaar[0] === '0' || aadhaar[0] === '1') return false; // Aadhaar doesn't start with 0 or 1

    const d = [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
      [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
      [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
      [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
      [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
      [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
      [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
      [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
      [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
    ];
    const p = [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
      [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
      [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
      [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
      [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
      [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
      [7, 0, 4, 6, 9, 1, 3, 2, 5, 8]
    ];
    const inv = [0, 4, 3, 2, 1, 5, 6, 7, 8, 9];

    let c = 0;
    const invertedArray = aadhaar.split('').map(Number).reverse();

    for (let i = 0; i < invertedArray.length; i++) {
      c = d[c][p[i % 8][invertedArray[i]]];
    }

    return c === 0;
  };

  return (
    <div className={`min-h-screen bg-[#111113] text-white overflow-x-hidden relative ${reduceMotion ? 'motion-reduce' : ''}`}>

      {/* Verification Hub Modal */}
      <AnimatePresence>
        {showVerification && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => { setShowVerification(false); setIdNumber(""); setIsVerified(false); setIdError(""); }}
            role="dialog" aria-modal="true"
          >
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1a1a1e] border border-blue-500/20 rounded-3xl p-8 max-w-sm w-full shadow-2xl overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <ShieldCheck size={120} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <ShieldCheck size={20} />
                  </div>
                  <h2 className="text-xl font-black">Citizen Verification Hub</h2>
                </div>

                {!isVerified ? (
                  <div className="space-y-6">
                    <p className="text-white/50 text-xs uppercase tracking-widest leading-relaxed">
                      Confirm your identity as an Indian citizen using your unique ID number (EPIC or Aadhaar).
                    </p>
                    <div>
                      <label className="block text-white/40 text-[10px] mb-2 uppercase font-bold">12-Digit Identity Number</label>
                      <input
                        type="text"
                        maxLength={12}
                        value={idNumber}
                        onChange={(e) => {
                          setIdNumber(e.target.value.replace(/\D/g, ""));
                          setIdError("");
                        }}
                        placeholder="0000 0000 0000"
                        className={`w-full bg-black/40 border ${idError ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-blue-400'} outline-none rounded-2xl px-4 py-4 text-white text-lg font-mono tracking-widest transition-all`}
                      />
                      {idError && <p className="text-red-400 text-[10px] mt-2 font-bold uppercase tracking-wider">{idError}</p>}
                    </div>
                    <button
                      onClick={() => {
                        if (idNumber.length < 12) {
                          setIdError("Incomplete ID: Please enter 12 digits.");
                          return;
                        }

                        setIsVerifying(true);
                        setTimeout(() => {
                          const isValid = validateAadhaar(idNumber);
                          setIsVerifying(false);
                          if (isValid) {
                            setIsVerified(true);
                          } else {
                            setIdError("Verification Failed: Invalid ID Format.");
                          }
                        }, 2000);
                      }}
                      disabled={idNumber.length < 12 || isVerifying}
                      className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-30 text-white font-bold rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2"
                    >
                      {isVerifying ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Securing Connection...
                        </>
                      ) : "Confirm Identity"}
                    </button>
                    <p className="text-[10px] text-white/30 text-center italic">
                      * Demo Purpose Only. System detects mathematical invalidity.
                    </p>
                  </div>
                ) : (
                  <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8 space-y-4">
                    <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full mx-auto flex items-center justify-center shadow-[0_0_40px_rgba(34,197,94,0.3)]">
                      <ShieldCheck size={40} />
                    </div>
                    <h3 className="text-2xl font-black text-white">Identity Verified</h3>
                    <p className="text-white/50 text-sm">Welcome, Citizen of India. Your electoral status is active and verified for the 2026 cycle.</p>
                    <button onClick={() => { setShowVerification(false); setIdNumber(""); setIsVerified(false); }}
                      className="mt-6 w-full py-3 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl transition-colors text-sm"
                    >Dismiss</button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Eligibility Modal */}
      <AnimatePresence>
        {showEligibility && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => { setShowEligibility(false); setEligibilityAge(""); }}
            role="dialog" aria-modal="true" aria-label="Voter Eligibility Checker"
          >
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1a1a1e] border border-orange-500/20 rounded-3xl p-8 max-w-sm w-full shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-orange-500/20 flex items-center justify-center text-orange-400">
                  <ShieldCheck size={20} />
                </div>
                <h2 className="text-xl font-black">Voter Eligibility Checker</h2>
              </div>
              <label className="block text-white/50 text-xs mb-2 uppercase tracking-widest">Your Age</label>
              <input
                type="number"
                min={1} max={120}
                value={eligibilityAge}
                onChange={(e) => setEligibilityAge(e.target.value)}
                placeholder="Enter your age"
                className="w-full bg-black/40 border border-white/10 focus:border-orange-400 outline-none rounded-2xl px-4 py-3 text-white text-lg font-semibold mb-5 transition-colors"
              />
              {eligibilityAge !== "" && (() => {
                const age = parseInt(eligibilityAge);
                if (isNaN(age) || age < 1) return null;
                if (age < 18) return (
                  <div className="rounded-2xl bg-red-500/10 border border-red-500/40 p-4">
                    <p className="text-red-400 font-bold text-sm flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center text-red-400 shrink-0 font-black text-xs">✕</span>
                      Not Eligible Yet
                    </p>
                    <p className="text-red-400/70 text-xs mt-1 ml-7">You&apos;ll be eligible to vote once you turn 18. Stay tuned and learn the process early!</p>
                  </div>
                );
                return (
                  <div className="rounded-2xl bg-green-500/10 border border-green-500/30 p-4">
                    <p className="text-green-400 font-bold text-sm">✓ You are Eligible to Vote!</p>
                    <p className="text-green-400/70 text-xs mt-1">Verify your voter registration beforehand and carry an approved identification document when you go to vote.</p>
                  </div>
                );
              })()}
              <button onClick={() => { setShowEligibility(false); setEligibilityAge(""); }}
                className="mt-6 w-full py-3 bg-orange-500/20 hover:bg-orange-500/30 text-orange-300 font-bold rounded-2xl transition-colors text-sm"
              >Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Voting Day Guide Modal */}
      <AnimatePresence>
        {showGuide && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setShowGuide(false)} role="dialog" aria-modal="true"
          >
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1a1a1e] border border-blue-500/20 rounded-3xl p-8 max-w-md w-full shadow-2xl max-h-[85vh] overflow-y-auto"
            >
              <h2 className="text-2xl font-black mb-2">Voting Day Guide</h2>
              <p className="text-white/50 text-sm mb-6">Follow these steps on election day:</p>
              <ol className="space-y-5">
                {[
                  { step: "Bring Your ID", desc: "Carry one valid photo ID (Aadhaar, EPIC, PAN etc.) to the polling booth." },
                  { step: "Join the Queue", desc: "Look for your name on the voter list. Officers will verify and give you a slip." },
                  { step: "Get the Ink Mark", desc: "An indelible ink mark is applied to your left index finger — proof you have voted." },
                  { step: "Enter the Booth", desc: "Go into the voting compartment alone. No phones or cameras allowed inside." },
                  { step: "Press the EVM Button", desc: "Find your candidate on the Electronic Voting Machine and press the blue button next to their name." },
                  { step: "Verify the VVPAT Slip", desc: "A paper slip appears in the VVPAT machine for 7 seconds — verify it matches your candidate." },
                  { step: "You're Done!", desc: "Your vote has been cast. Exit the booth proudly — democracy thanks you!" },
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="w-7 h-7 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-black shrink-0 mt-0.5">{i + 1}</span>
                    <div>
                      <div className="text-white font-bold text-sm">{item.step}</div>
                      <div className="text-white/50 text-xs mt-1">{item.desc}</div>
                    </div>
                  </li>
                ))}
              </ol>
              <button onClick={() => setShowGuide(false)}
                className="mt-8 w-full py-3 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 font-bold rounded-2xl transition-colors text-sm"
              >Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Myths vs Facts Modal */}
      <AnimatePresence>
        {mythIndex !== null && (() => {
          const myths = [
            { myth: "You need a Voter ID card to vote.", fact: "Wrong! Any of 12 approved IDs work — Aadhaar, PAN, Passport, Driving Licence and more." },
            { myth: "Voting takes hours — it's not worth it.", fact: "Most booths process voters in under 10 minutes. The ECI has strict time management rules." },
            { myth: "My single vote doesn't make a difference.", fact: "Elections have been won or lost by a single vote in India. Every vote counts legally and statistically." },
            { myth: "You can take a photo of your ballot to prove who you voted for.", fact: "Strictly illegal! No phones inside the booth. The EVM is designed to keep your vote secret." },
          ];
          const m = myths[mythIndex];
          return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
              onClick={() => { setMythIndex(null); setMythFlipped(false); }}
              role="dialog" aria-modal="true"
            >
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-sm w-full"
              >
                <div
                  className="relative w-full cursor-pointer"
                  style={{ perspective: '1000px', height: '260px' }}
                  onClick={() => setMythFlipped(f => !f)}
                >
                  <motion.div
                    className="w-full h-full"
                    style={{ transformStyle: 'preserve-3d' }}
                    animate={{ rotateY: mythFlipped ? 180 : 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="absolute inset-0 bg-[#1a1a1e] border border-rose-500/30 rounded-3xl p-8 flex flex-col justify-center" style={{ backfaceVisibility: 'hidden' }}>
                      <p className="text-rose-400 text-xs font-bold uppercase tracking-widest mb-3">Common Myth</p>
                      <p className="text-white text-xl font-black leading-snug">{m.myth}</p>
                      <p className="text-white/40 text-xs mt-6">Tap to reveal the fact →</p>
                    </div>
                    <div className="absolute inset-0 bg-[#1a1a1e] border border-green-500/30 rounded-3xl p-8 flex flex-col justify-center" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                      <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-3">The Fact</p>
                      <p className="text-white text-lg font-semibold leading-snug">{m.fact}</p>
                    </div>
                  </motion.div>
                </div>
                <div className="flex justify-between mt-4 gap-2">
                  <button onClick={() => { setMythIndex(i => Math.max(0, (i ?? 0) - 1)); setMythFlipped(false); }}
                    disabled={mythIndex === 0}
                    className="flex-1 py-2 glass-card text-white/60 rounded-xl text-sm disabled:opacity-30">← Prev</button>
                  <button onClick={() => { setMythIndex(null); setMythFlipped(false); }}
                    className="flex-1 py-2 bg-white/10 text-white rounded-xl text-sm">Close</button>
                  <button onClick={() => { setMythIndex(i => Math.min(myths.length - 1, (i ?? 0) + 1)); setMythFlipped(false); }}
                    disabled={mythIndex === myths.length - 1}
                    className="flex-1 py-2 glass-card text-white/60 rounded-xl text-sm disabled:opacity-30">Next →</button>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Required IDs Modal */}
      <AnimatePresence>
        {showIDs && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setShowIDs(false)} role="dialog" aria-modal="true" aria-label="Required IDs"
          >
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1a1a1e] border border-orange-500/20 rounded-3xl p-8 max-w-md w-full shadow-2xl"
            >
              <h2 className="text-2xl font-black mb-2">Accepted Voter IDs</h2>
              <p className="text-white/50 text-sm mb-6">Any one of the following documents is valid at the polling booth:</p>
              <ul className="space-y-3">
                {[
                  { name: "Aadhaar Card", note: "Physical or m-Aadhaar app" },
                  { name: "EPIC (Voter ID Card)", note: "Issued by Election Commission" },
                  { name: "PAN Card", note: "Permanent Account Number" },
                  { name: "Driving Licence", note: "Valid, government-issued" },
                  { name: "Indian Passport", note: "Valid or expired" },
                  { name: "MGNREGA Job Card", note: "With photograph" },
                  { name: "Bank / Post Office Passbook", note: "With photograph" },
                  { name: "Pension Document", note: "With photograph" },
                  { name: "Smart Card (CGHS / ESIC)", note: "Health scheme cards" },
                  { name: "NPR Smart Card", note: "National Population Register" },
                ].map((id, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1 w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</span>
                    <div>
                      <div className="text-white font-semibold text-sm">{id.name}</div>
                      <div className="text-white/40 text-xs">{id.note}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <button onClick={() => setShowIDs(false)}
                className="mt-8 w-full py-3 bg-orange-500/20 hover:bg-orange-500/30 text-orange-300 font-bold rounded-2xl transition-colors text-sm"
              >Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessibility Controls */}
      <nav className="fixed top-4 right-4 z-[100] flex gap-2" aria-label="Accessibility controls">
        <button
          id="motion-toggle"
          onClick={() => setReduceMotion(!reduceMotion)}
          className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white/40 hover:text-white transition-all"
          aria-label={reduceMotion ? "Enable animations" : "Reduce animations"}
          aria-pressed={reduceMotion}
        >
          {reduceMotion ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
        </button>
      </nav>



      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-10 px-6 max-w-7xl mx-auto flex flex-col items-center gap-12 text-center" aria-labelledby="hero-heading">
        <div className="space-y-6 max-w-4xl">
          <h2 id="hero-heading" className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9] text-white">
            Chunaav Sathi <br />
            <span className="bg-gradient-to-r from-orange-400 to-green-400 bg-clip-text text-transparent">AI Experience</span>
          </h2>
          <p className="text-lg md:text-xl text-white/60 mx-auto max-w-2xl">
            Empowering the next generation of voters by simplifying the civic journey through personalized, easy-to-follow guidance.
          </p>
        </div>
      </section>

      {/* Floating Info Cards - NOW DIRECTLY BELOW HERO */}
      <section className="relative z-10 py-10 px-6" aria-labelledby="resources-heading">
        <h2 id="resources-heading" className="sr-only">Voter Resources</h2>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FloatingCard delay={0.1} accent="blue" onClick={() => setShowVerification(true)}>
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 mb-6" aria-hidden="true">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Digital Verification</h3>
            <p className="text-white/60 text-sm leading-relaxed">Securely confirm your Indian citizenship status online.</p>
            <p className="text-blue-400 text-xs mt-4 font-semibold">Verify Identity →</p>
          </FloatingCard>

          <FloatingCard delay={0.2} accent="orange" onClick={() => setShowEligibility(true)}>
            <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-400 mb-6" aria-hidden="true">
              <UserPlus size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Voter Eligibility</h3>
            <p className="text-white/60 text-sm leading-relaxed">Check if you qualify to vote based on your age.</p>
            <p className="text-orange-400 text-xs mt-4 font-semibold">Tap to check eligibility →</p>
          </FloatingCard>

          <FloatingCard delay={0.3} accent="green">
            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400 mb-6" aria-hidden="true">
              <Search size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4">Official Helplines</h3>
            <div className="grid grid-cols-1 gap-4 text-sm text-left">
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <div className="text-orange-400 font-black text-xl">1800-111-1950</div>
                <div className="text-white/50 text-[10px] uppercase font-bold">ECI Toll-Free Number</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-white font-bold text-lg">1950</div>
                  <div className="text-white/50 text-[10px]">Voter Help</div>
                </div>
                <div>
                  <div className="text-white font-bold text-lg">1091</div>
                  <div className="text-white/50 text-[10px]">Women Care</div>
                </div>
              </div>
            </div>
          </FloatingCard>

          <FloatingCard delay={0.4} accent="rose" onClick={() => setShowIDs(true)}>
            <div className="w-12 h-12 rounded-xl bg-rose-500/20 flex items-center justify-center text-rose-400 mb-6" aria-hidden="true">
              <ClipboardList size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Required IDs</h3>
            <p className="text-white/60 text-sm leading-relaxed">Full list of accepted IDs including digital versions.</p>
            <p className="text-rose-400 text-xs mt-4 font-semibold">Tap to view full list →</p>
          </FloatingCard>

          <FloatingCard delay={0.5} accent="blue" onClick={() => setShowGuide(true)}>
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 mb-6" aria-hidden="true">
              <Vote size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Voting Day Guide</h3>
            <p className="text-white/60 text-sm leading-relaxed">Step-by-step walkthrough of the physical voting process.</p>
            <p className="text-blue-400 text-xs mt-4 font-semibold">Tap to view guide →</p>
          </FloatingCard>

          <FloatingCard delay={0.6} accent="amber" onClick={() => { setMythIndex(0); setMythFlipped(false); }}>
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 mb-6" aria-hidden="true">
              <span className="text-2xl">💡</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Myths vs. Facts</h3>
            <p className="text-white/60 text-sm leading-relaxed">Discover the real legal truth behind common voting myths.</p>
            <p className="text-amber-400 text-xs mt-4 font-semibold">Tap to flip cards →</p>
          </FloatingCard>
        </div>
      </section>

      {/* Hero Analytics Panels - TWO GRAPHS - MOVED DOWN */}
      <section className="relative z-10 py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl mx-auto">
          {/* Card 1: Voter Participation */}
          <div className="rounded-3xl border border-white/10 bg-[#16161a] overflow-hidden shadow-2xl text-left">
            <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-tighter">Participation Index</h3>
                <p className="text-white/40 text-[10px] mt-0.5 uppercase tracking-widest">Real-time Turnout</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-4xl font-black text-white">71.2%</p>
                  <p className="text-green-400 text-xs font-bold">+3.8% Forecast</p>
                </div>
                <div className="flex gap-1 h-12 items-end">
                  {[30, 45, 38, 52, 48, 65].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }} animate={{ height: `${h}%` }}
                      className="w-2 bg-white/10 rounded-t-sm"
                    />
                  ))}
                  <motion.div initial={{ height: 0 }} animate={{ height: '80%' }} className="w-2 bg-green-500 rounded-t-sm" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] uppercase font-bold text-white/30">
                  <span>Current Phase</span>
                  <span>Target 75%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '71.2%' }} className="h-full bg-gradient-to-r from-orange-500 to-green-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Youth Engagement */}
          <div className="rounded-3xl border border-white/10 bg-[#16161a] overflow-hidden shadow-2xl text-left">
            <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-tighter">Gen-Z Engagement</h3>
                <p className="text-white/40 text-[10px] mt-0.5 uppercase tracking-widest">Demographic Shift</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center">
                <Vote size={14} className="text-orange-500" />
              </div>
            </div>
            <div className="p-6">
              <div className="flex gap-4 items-center">
                <div className="relative w-24 h-24">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                    <circle cx="18" cy="18" r="16" fill="none" stroke="#f97316" strokeWidth="3" strokeDasharray="45 100" strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-black text-xl">45%</span>
                  </div>
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-white/50">First-time Voters</span>
                    <span className="text-xs font-bold text-orange-400">+12%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-white/50">Digital Outreach</span>
                    <span className="text-xs font-bold text-blue-400">89%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-white/50">Awareness Score</span>
                    <span className="text-xs font-bold text-green-400">A+</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
                <span className="text-[10px] text-white/30 font-bold uppercase">Impact Factor</span>
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map(k => <div key={k} className="w-6 h-6 rounded-full border-2 border-[#16161a] bg-slate-800" />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Election Orbit Section */}
      <section className="relative z-10 py-10 px-6" aria-labelledby="timeline-heading">
        <div className="max-w-7xl mx-auto text-center">
          <h2 id="timeline-heading" className="text-4xl md:text-5xl font-black mb-8">Phases of Election</h2>
          <ElectionOrbit />
        </div>
      </section>

      {/* AI Assistant Showcase */}
      <section className="relative z-10 py-20 px-6" aria-labelledby="showcase-heading">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 text-left">
            <h2 id="showcase-heading" className="text-5xl font-black tracking-tight leading-none text-white">Ask the <br /><span className="bg-gradient-to-r from-orange-400 to-green-400 bg-clip-text text-transparent">AI Assistant</span></h2>
            <p className="text-lg text-white/60 leading-relaxed">
              Don&apos;t want to read long documents? Just ask Chunaav Sathi any question about the upcoming elections and get verified, instant answers.
            </p>
            <div className="flex gap-4" role="group" aria-label="Platform statistics">
              <div className="flex-1 p-6 rounded-3xl border border-white/10 bg-white/[0.03]">
                <div className="text-3xl font-black" aria-label="96 crore registered voters">96Cr+</div>
                <div className="text-xs text-white/40 uppercase tracking-widest mt-2 font-semibold">Registered Voters</div>
              </div>
              <div className="flex-1 p-6 rounded-3xl border border-white/10 bg-white/[0.03]">
                <div className="text-3xl font-black" aria-label="543 parliamentary constituencies">543</div>
                <div className="text-xs text-white/40 uppercase tracking-widest mt-2 font-semibold">Constituencies</div>
              </div>
            </div>
          </div>
          <div className="relative group">
            <AIChatShowcase />
          </div>
        </div>
      </section>

      {/* Footer - CENTERED & BRANDED */}
      <footer className="relative z-10 py-12 px-6 border-t border-white/5 text-center text-white/30 text-xs font-medium" role="contentinfo">
        <p>© 2026 Chunaav Sathi. Interactive Guidance for the Modern Electorate.</p>
      </footer>

      {/* Background & Cursor */}
      <div className="fixed inset-0 z-[-1] pointer-events-none" aria-hidden="true">
        {/* Colorful Base Gradient */}
        <div className="absolute inset-0 bg-[#0c0c0e]" />
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_50%,#1e1b4b_0%,#0c0c0e_100%)]" />
        
        {/* Dynamic Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-orange-600/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-green-600/10 blur-[140px] rounded-full" />
        <div className="absolute top-[30%] right-[10%] w-[40%] h-[40%] bg-blue-600/10 blur-[140px] rounded-full" />
        <div className="absolute top-[50%] left-[5%] w-[40%] h-[40%] bg-purple-600/10 blur-[140px] rounded-full" />
        
        {/* Glass Overlay */}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
      </div>

      {!reduceMotion && <CursorTrail />}
    </div>
  );
}

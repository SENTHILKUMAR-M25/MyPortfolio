import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const letters = ["S", "E", "N", "T", "H", "I", "L"];

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("loading"); // loading | done

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setPhase("done");
            setTimeout(onComplete, 900);
          }, 400);
          return 100;
        }
        return prev + Math.random() * 4 + 1;
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#030712] overflow-hidden"
        >
          {/* Grid bg */}
          <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />

          {/* Purple ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] pointer-events-none" style={{ background: "rgba(83,31,143,0.12)" }} />

          {/* Outer spinning ring */}
          <div className="absolute w-64 h-64 rounded-full spin-slow" style={{ border: "1px solid rgba(83,31,143,0.2)" }} />
          <div className="absolute w-48 h-48 rounded-full spin-reverse" style={{ border: "1px solid rgba(83,31,143,0.1)" }} />

          {/* Center logo area */}
          <div className="relative flex flex-col items-center gap-8">

            {/* Letter reveal */}
            <div className="flex gap-1">
              {letters.map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
                  className="text-5xl font-black tracking-tighter text-white"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {letter === "I" ? (
                    <span className="text-purple-500">{letter}</span>
                  ) : (
                    letter
                  )}
                </motion.span>
              ))}
            </div>

            {/* Role text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-xs tracking-[0.4em] uppercase text-zinc-500 font-mono"
            >
              Full Stack Developer
            </motion.p>

            {/* Progress bar */}
            <div className="w-64">
              <div className="h-[1px] w-full bg-zinc-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full relative"
                  style={{
                    background: "linear-gradient(to right, rgba(83,31,143,0.8), rgba(139,92,246,0.6))",
                    width: `${Math.min(progress, 100)}%`,
                  }}
                  transition={{ ease: "easeOut" }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full blur-sm" style={{ background: "#8b5cf6" }} />
                </motion.div>
              </div>

              {/* Percentage */}
              <div className="flex justify-between mt-2">
                <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
                  Initializing
                </span>
                <span className="text-[10px] font-mono text-purple-500 font-bold">
                  {Math.min(Math.round(progress), 100)}%
                </span>
              </div>
            </div>

            {/* Loading dots */}
            <div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "#531F8F" }}
                />
              ))}
            </div>
          </div>

          {/* Corner decorations */}
          <div className="absolute top-6 left-6 text-[10px] font-mono text-zinc-700 tracking-widest">
            SK.PORTFOLIO
          </div>
          <div className="absolute bottom-6 right-6 text-[10px] font-mono text-zinc-700 tracking-widest">
            v2.0.0
          </div>
          <div className="absolute bottom-6 left-6 text-[10px] font-mono text-zinc-700 tracking-widest">
            {new Date().getFullYear()}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

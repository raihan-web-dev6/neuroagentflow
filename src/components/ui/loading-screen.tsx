
"use client";

import { motion } from "framer-motion";
import { BrainCircuit, LoaderCircle } from "lucide-react";

export default function LoadingScreen() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#030407]">
      {/* Blue ambient glow */}
      <div className="pointer-events-none absolute -top-80 left-1/2 h-[650px] w-[900px] -translate-x-1/2 rounded-[50%] bg-blue-600/20 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 flex flex-col items-center"
      >
        {/* Animated logo */}
        <div className="relative mb-10 flex h-28 w-28 items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0 rounded-full border border-blue-500/30 border-t-blue-400"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-3 rounded-full border border-blue-400/20 border-b-blue-400"
          />

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10 shadow-[0_0_45px_rgba(37,99,235,0.3)]">
            <BrainCircuit className="h-9 w-9 text-blue-400" />
          </div>

          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -right-1 top-5 h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_15px_#3b82f6]"
          />
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Neuro<span className="text-blue-400">AgentFlow</span>
        </h1>

        <p className="mt-3 text-sm text-slate-500">
          Your intelligent AI automation workspace
        </p>

        <div className="mt-12 flex items-center gap-3">
          <LoaderCircle className="h-4 w-4 animate-spin text-blue-400" />
          <motion.span
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="text-xs font-medium tracking-[0.2em] text-blue-300/80"
          >
            INITIALIZING EXPERIENCE
          </motion.span>
        </div>

        {/* Loading progress decoration */}
        <div className="mt-5 h-[2px] w-48 overflow-hidden rounded-full bg-slate-800">
          <motion.div
            animate={{ x: ["-100%", "200%"] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-blue-400 to-transparent"
          />
        </div>
      </motion.div>

      <p className="absolute bottom-8 text-[10px] tracking-[0.25em] text-slate-700">
        POWERED BY INTELLIGENCE
      </p>
    </main>
  );
}

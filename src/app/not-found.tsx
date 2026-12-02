
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BrainCircuit,
  Home,
  Search,
} from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#030407] px-6 py-20">
      {/* Atmospheric glow */}
      <div className="pointer-events-none absolute -top-96 left-1/2 h-[750px] w-[1000px] -translate-x-1/2 rounded-[50%] bg-blue-700/20 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[130px]" />

      {/* Decorative grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#64748b 1px, transparent 1px), linear-gradient(90deg, #64748b 1px, transparent 1px)",
          backgroundSize: "55px 55px",
          maskImage:
            "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto w-full max-w-2xl text-center"
      >
        {/* Brand */}
        <Link
          href="/"
          className="mb-14 inline-flex items-center gap-2.5"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10">
            <BrainCircuit className="h-5 w-5 text-blue-400" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-white">
            Neuro<span className="text-blue-400">AgentFlow</span>
          </span>
        </Link>

        {/* 404 */}
        <div className="relative">
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-1/2 -z-10 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/15 blur-[70px]"
          />

          <h1 className="select-none text-[130px] font-black leading-none tracking-[-0.09em] text-transparent sm:text-[190px]"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #93c5fd 0%, #3b82f6 40%, #172554 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
            }}
          >
            404
          </h1>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-blue-400/40 bg-[#080d1b] shadow-[0_0_50px_rgba(59,130,246,0.3)]"
          >
            <Search className="h-6 w-6 text-blue-400" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/[0.07] px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            ERROR 404 · PAGE NOT FOUND
          </span>

          <h2 className="mt-7 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
            Lost in the{" "}
            <span className="text-blue-400">digital universe?</span>
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
            The page you're looking for doesn't exist, may have
            been moved, or is temporarily unavailable.
          </p>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"
        >
          <Link
            href="/"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(37,99,235,0.2)] transition-all hover:bg-blue-500 hover:shadow-[0_0_40px_rgba(37,99,235,0.35)]"
          >
            <Home className="h-4 w-4" />
            Back to homepage
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-slate-300 transition-all hover:border-blue-400/30 hover:bg-blue-500/[0.06] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Go back
          </button>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-8 text-center text-[10px] tracking-[0.2em] text-slate-700">
        NEUROAGENTFLOW · BUILD AGENTS. AUTOMATE EVERYTHING.
      </div>
    </main>
  );
}

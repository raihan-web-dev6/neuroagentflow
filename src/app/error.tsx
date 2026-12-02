
"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  BrainCircuit,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";
import Link from "next/link";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#030407] px-6 py-20">
      {/* Blue ambient glow */}
      <div className="pointer-events-none absolute -top-80 left-1/2 h-[700px] w-[950px] -translate-x-1/2 rounded-[50%] bg-blue-700/20 blur-[130px]" />

      <div className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto w-full max-w-lg text-center"
      >
        {/* Logo */}
        <Link href="/" className="mb-12 inline-flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10">
            <BrainCircuit className="h-5 w-5 text-blue-400" />
          </div>

          <span className="text-lg font-semibold text-white">
            Neuro<span className="text-blue-400">AgentFlow</span>
          </span>
        </Link>

        {/* Error icon */}
        <div className="relative mx-auto mb-9 flex h-28 w-28 items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0 rounded-full border border-blue-500/20 border-t-blue-400"
          />

          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="flex h-20 w-20 items-center justify-center rounded-3xl border border-blue-400/20 bg-blue-500/10 shadow-[0_0_45px_rgba(37,99,235,0.2)]"
          >
            <AlertTriangle className="h-9 w-9 text-blue-400" />
          </motion.div>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/[0.07] px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-blue-300">
          <ShieldAlert className="h-3.5 w-3.5" />
          SYSTEM INTERRUPTED
        </span>

        <h1 className="mt-7 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Something went{" "}
          <span className="text-blue-400">wrong.</span>
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-400">
          An unexpected error interrupted this experience.
          Don't worry, your workspace is still here.
          Try again or return to the homepage.
        </p>

        {/* Development-only error details */}
        {process.env.NODE_ENV === "development" && (
          <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/[0.04] p-4 text-left">
            <p className="text-xs font-semibold text-red-400">
              Development error details
            </p>
            <p className="mt-2 break-words text-xs leading-6 text-slate-400">
              {error.message}
            </p>
            {error.digest && (
              <p className="mt-2 text-[10px] text-slate-600">
                Error ID: {error.digest}
              </p>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={reset}
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(37,99,235,0.2)] transition-all hover:bg-blue-500 hover:shadow-[0_0_40px_rgba(37,99,235,0.35)]"
          >
            <RefreshCw className="h-4 w-4 transition-transform group-hover:rotate-180" />
            Try again
          </button>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-slate-300 transition-all hover:border-blue-400/30 hover:bg-blue-500/[0.06] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </motion.div>

      <div className="absolute bottom-8 text-center text-[10px] tracking-[0.2em] text-slate-700">
        NEUROAGENTFLOW · BUILD AGENTS. AUTOMATE EVERYTHING.
      </div>
    </main>
  );
}

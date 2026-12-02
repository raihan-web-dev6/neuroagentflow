"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Mail,
  Lock,
  BrainCircuit,
  Sparkles,
  Loader2,
  ShieldCheck,
} from "lucide-react";

import { loginSchema } from "@/schemas/auth.schema";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setFieldErrors({});

    const validation = loginSchema.safeParse({
      email,
      password,
    });

    if (!validation.success) {
      const errors = validation.error.flatten().fieldErrors;

      setFieldErrors({
        email: errors.email?.[0],
        password: errors.password?.[0],
      });

      return;
    }

    try {
      setLoading(true);

      const result = await signIn("credentials", {
        email: validation.data.email,
        password: validation.data.password,
        redirect: false,
        callbackUrl: "/",
      });

      if (result?.error) {
        setError("Invalid email or password. Please try again.");
        return;
      }

      if (result?.ok) {
  window.location.replace("/");
}
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setGoogleLoading(true);
      setError("");

      await signIn("google", {
        callbackUrl: "/",
      });
    } catch {
      setError("Unable to continue with Google. Please try again.");
      setGoogleLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050711] px-5 py-10 text-white">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/neuroagent-bg.png')",
          backgroundPosition: "center 58%",
        }}
      />

      {/* Background overlays */}
      <div className="absolute inset-0 bg-[#050711]/35" />

      <div className="absolute inset-0 bg-gradient-to-b from-[#080d20]/20 via-transparent to-black/70" />

      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-[-250px] h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[140px]" />

      {/* Main content */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-2">

        {/* Left branding section */}
        <motion.section
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hidden lg:block"
        >
          <Link href="/" className="mb-14 inline-flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10 shadow-[0_0_35px_rgba(37,99,235,0.2)]">
              <BrainCircuit className="h-7 w-7 text-blue-300" />
            </div>

            <div>
              <h1 className="text-xl font-semibold tracking-tight">
                NeuroAgent<span className="text-blue-400">Flow</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[3px] text-slate-500">
                Intelligent automation
              </p>
            </div>
          </Link>

          <div className="max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.07] px-4 py-2 text-xs text-blue-200">
              <Sparkles className="h-3.5 w-3.5" />
              Your AI automation workspace
            </div>

            <h2 className="text-5xl font-semibold leading-[1.15] tracking-tight xl:text-6xl">
              Turn your ideas into{" "}
              <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
                intelligent agents.
              </span>
            </h2>

            <p className="mt-7 max-w-md text-base leading-8 text-slate-400">
              Build powerful AI agents, connect intelligent tools, and
              automate your workflows from one unified workspace.
            </p>

            <div className="mt-12 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                <ShieldCheck className="h-5 w-5 text-blue-300" />
              </div>

              <div>
                <p className="text-sm font-medium text-slate-200">
                  Your workspace, your intelligence
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Secure access to your automation workspace
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Login form */}
        <motion.section
          initial={{ opacity: 0, y: 25, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto w-full max-w-md"
        >
          <div className="rounded-[28px] border border-white/[0.12] bg-[#090d19]/80 p-7 shadow-[0_20px_100px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:p-9">

            {/* Mobile logo */}
            <Link
              href="/"
              className="mb-9 flex items-center justify-center gap-3 lg:hidden"
            >
              <BrainCircuit className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-semibold">
                NeuroAgent<span className="text-blue-400">Flow</span>
              </span>
            </Link>

            {/* Header */}
            <div className="mb-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10">
                <Sparkles className="h-6 w-6 text-blue-300" />
              </div>

              <h2 className="text-3xl font-semibold tracking-tight">
                Welcome back
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Sign in to continue building something intelligent.
              </p>
            </div>

            {/* Google login */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={googleLoading || loading}
              className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {googleLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <svg viewBox="0 0 48 48" className="h-5 w-5">
                  <path fill="#EA4335" d="M24 9.5c3.5 0 6.3 1.2 8.6 3.3l6.4-6.4C35.1 2.4 30 0 24 0 14.6 0 6.5 5.4 2.5 13.3l7.5 5.8C11.8 13.1 17.4 9.5 24 9.5Z" transform="translate(0 4)" />
                  <path fill="#4285F4" d="M47.5 24.5c0-1.6-.2-3.2-.5-4.7H24v9h13.2c-.6 2.9-2.2 5.3-4.7 6.9l7.4 5.7c4.3-4 7.6-9.9 7.6-16.9Z" />
                  <path fill="#FBBC05" d="M10 28.7a14.5 14.5 0 0 1 0-9.4l-7.5-5.8a24 24 0 0 0 0 21l7.5-5.8Z" transform="translate(0 0)" />
                  <path fill="#34A853" d="M24 48c6.5 0 12-2.1 16-5.8l-7.4-5.7c-2.1 1.4-4.9 2.2-8.6 2.2-6.6 0-12.2-3.6-14-9.1l-7.5 5.8C6.5 43.6 14.6 48 24 48Z" />
                </svg>
              )}

              Continue with Google
            </button>

            {/* Divider */}
            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-[11px] uppercase tracking-[2px] text-slate-500">
                Or continue with email
              </span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* Login form */}
            <form onSubmit={handleLogin} className="space-y-5">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Email address
                </label>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-500" />

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={`h-12 w-full rounded-xl border bg-white/[0.035] pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500/70 focus:bg-blue-500/[0.04] focus:ring-4 focus:ring-blue-500/10 ${
                      fieldErrors.email
                        ? "border-red-500/60"
                        : "border-white/10"
                    }`}
                  />
                </div>

                {fieldErrors.email && (
                  <p className="mt-2 text-xs text-red-400">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-slate-300"
                  >
                    Password
                  </label>

                  <Link
                    href="/forgot-password"
                    className="text-xs text-blue-400 transition hover:text-blue-300"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-500" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className={`h-12 w-full rounded-xl border bg-white/[0.035] pl-12 pr-12 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500/70 focus:bg-blue-500/[0.04] focus:ring-4 focus:ring-blue-500/10 ${
                      fieldErrors.password
                        ? "border-red-500/60"
                        : "border-white/10"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOff className="h-[18px] w-[18px]" />
                    ) : (
                      <Eye className="h-[18px] w-[18px]" />
                    )}
                  </button>
                </div>

                {fieldErrors.password && (
                  <p className="mt-2 text-xs text-red-400">
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              {/* Error message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-red-500/20 bg-red-500/[0.08] px-4 py-3 text-sm text-red-300"
                >
                  {error}
                </motion.div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading || googleLoading}
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-sm font-semibold text-white shadow-[0_5px_25px_rgba(37,99,235,0.25)] transition hover:from-blue-500 hover:to-blue-400 hover:shadow-[0_5px_35px_rgba(37,99,235,0.4)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in to your workspace
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>

            {/* Register link */}
            <p className="mt-7 text-center text-sm text-slate-400">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-blue-400 transition hover:text-blue-300"
              >
                Create account
              </Link>
            </p>

            {/* Footer */}
            <div className="mt-8 flex items-center justify-center gap-2 border-t border-white/[0.07] pt-6 text-[11px] text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5" />
              Secure authentication powered by NeuroAgentFlow
            </div>
          </div>

          <p className="mt-6 text-center text-[11px] text-slate-500">
            © {new Date().getFullYear()} NeuroAgentFlow. All rights reserved.
          </p>
        </motion.section>
      </div>
    </main>
  );
}
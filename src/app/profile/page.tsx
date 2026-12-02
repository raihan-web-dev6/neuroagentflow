
"use client";

import { ArrowLeft, Mail, User, ShieldCheck } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function Profile() {
  const { data: session, status } = useSession();

  const name = session?.user?.name || "User";
  const email = session?.user?.email || "No email available";
  const image = session?.user?.image;

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#030712] text-gray-400">
        Loading profile...
      </div>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030712] px-5 py-8 text-white">

      {/* Background Glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[150px]" />
      <div className="pointer-events-none absolute right-[-100px] top-[45%] h-[350px] w-[350px] rounded-full bg-indigo-600/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-[-150px] left-[-100px] h-[350px] w-[350px] rounded-full bg-blue-500/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Navbar */}
        <div className="flex items-center justify-between gap-4">
          <Link href="/agents" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 ring-1 ring-blue-400/20">
              <User size={23} />
            </div>
            <div>
              <h2 className="text-lg font-semibold tracking-tight">
                NeuroAgentFlow
              </h2>
              <p className="text-xs text-gray-500">Your Profile</p>
            </div>
          </Link>

          <Link
            href="/agents"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-gray-300 transition hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-white"
          >
            <ArrowLeft size={16} />
            <span>Back to Agents</span>
          </Link>
        </div>

        {/* Profile Heading */}
        <div className="mb-12 mt-20 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-medium text-blue-300">
            <ShieldCheck size={14} />
            Account Information
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Welcome to your{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Profile
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-gray-400 sm:text-base">
            Manage and view your account information in your AI workspace.
          </p>
        </div>

        {/* Profile Card */}
        <div className="mx-auto max-w-xl">
          <div className="relative overflow-hidden rounded-2xl p-[2px]">

            {/* Animated Gradient Border */}
            <div className="pointer-events-none absolute inset-[-200%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,transparent_75%,#38bdf8_90%,#818cf8_100%)]" />

            {/* Card Content */}
            <div className="relative rounded-[14px] bg-[#030712] p-7 sm:p-10">

              {/* Avatar */}
              <div className="flex flex-col items-center text-center">
                {image ? (
                  <img
                    src={image}
                    alt={`${name}'s profile`}
                    referrerPolicy="no-referrer"
                    className="h-28 w-28 rounded-full border-2 border-blue-400/40 object-cover shadow-[0_0_35px_rgba(59,130,246,0.2)]"
                  />
                ) : (
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-blue-400/40 bg-blue-500/10 text-5xl font-bold text-blue-400 shadow-[0_0_35px_rgba(59,130,246,0.2)]">
                    {name.charAt(0).toUpperCase()}
                  </div>
                )}

                <h2 className="mt-6 text-2xl font-bold sm:text-3xl">
                  {name}
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  NeuroAgentFlow Member
                </p>

                <div className="mt-5 flex items-center gap-2 rounded-full border border-green-400/15 bg-green-400/[0.07] px-3 py-1.5 text-xs text-green-400">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  Account Active
                </div>
              </div>

              {/* Divider */}
              <div className="my-9 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

              {/* Account Details */}
              <div className="space-y-4">

                <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-4 transition hover:border-blue-400/20">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                      <User size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-gray-500">Full Name</p>
                      <p className="mt-1 break-words text-sm font-medium text-gray-200">
                        {name}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-4 transition hover:border-blue-400/20">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                      <Mail size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-gray-500">Email Address</p>
                      <p className="mt-1 break-all text-sm font-medium text-gray-200">
                        {email}
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              <p className="mt-8 text-center text-xs text-gray-600">
                Your AI workspace. Your information.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-12 text-center text-xs text-gray-600">
          © 2026 NeuroAgentFlow. Build Agents. Automate Everything.
        </p>

      </div>
    </main>
  );
}

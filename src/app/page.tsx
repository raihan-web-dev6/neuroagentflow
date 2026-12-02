"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Sidebar from "@/components/ui/dashboard/Sidebar";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

function Page() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { data: session } = useSession();
  const userName = session?.user?.name || "User";
  const firstName = userName.split(" ")[0];
  const userEmail = session?.user?.email || "";
  const userImage = session?.user?.image;

  // Close sidebar initially on mobile
  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#020817]">
      {/* Ambient Background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-48 right-0 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[150px]" />

        <div className="absolute top-[30%] left-[25%] h-[400px] w-[400px] rounded-full bg-indigo-600/10 blur-[150px]" />

        <div className="absolute bottom-0 right-[15%] h-[350px] w-[350px] rounded-full bg-cyan-600/10 blur-[140px]" />
      </div>

      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Main Content */}
      <div
        className={`relative z-10 flex min-h-screen flex-col transition-all duration-300 ease-in-out ${
          isSidebarOpen ? "md:pl-64" : "md:pl-0"
        }`}
      >
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-white/10 bg-[#020817]/80 px-4 text-white backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-4">
            {/* Sidebar Toggle - All Screen Sizes */}
            <button
              onClick={toggleSidebar}
              aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-gray-300 transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400"
            >
              {isSidebarOpen ? <X size={21} /> : <Menu size={21} />}
            </button>

            <span className="text-lg font-bold tracking-tight text-white">
              NeuroAgent<span className="text-blue-500">Flow</span>
            </span>
          </div>

          {/* Right Navbar */}
          <div className="flex items-center gap-3">
            <div className="hidden text-sm text-gray-400 sm:block">
              <p className="font-semibold text-white">
                <span className="text-blue-500">Welcome, </span> {firstName}
              </p>
              <p className="truncate text-gray-400">{userEmail}</p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
              {userName.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 space-y-6 p-4 md:p-8">
          {/* Welcome Hero Section */}
          <section className="relative overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-[#0B1730] via-[#102B52] to-[#111A3A] p-6 md:p-10">
            {/* Background Glow Effects */}
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-purple-600/20 blur-[100px]" />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-5">
              {/* Left Content */}
              <div className="lg:col-span-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
                  YOUR AI AUTOMATION WORKSPACE
                </span>

                <h1 className="mt-6 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Welcome to
                  <br />
                  NeuroAgent
                  <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Flow
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-sm leading-7 text-gray-300 md:text-base">
                  Build intelligent AI agents, automate repetitive tasks, and
                  transform the way you work. Everything you need, in one
                  workspace.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
      href="/agents"
      className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-blue-500/40"
    >
      Create New Agent
      <span className="transition-transform group-hover:translate-x-1">→</span>
    </Link>

                  <button className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-gray-200 transition hover:bg-white/10">
                    Explore Templates
                  </button>
                </div>
              </div>

              {/* Right Illustration / Preview */}
              <div className="relative flex min-h-[230px] items-center justify-center lg:col-span-2">
                <div className="absolute h-48 w-48 rounded-full bg-blue-500/20 blur-3xl" />

                <div className="relative w-full max-w-xs rounded-2xl border border-white/10 bg-[#071326]/80 p-5 shadow-2xl backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-400">WORKFLOW PREVIEW</p>
                      <h3 className="mt-1 font-semibold text-white">
                        AI Automation
                      </h3>
                    </div>
                    <span className="rounded-lg bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                      Active
                    </span>
                  </div>

                  <div className="my-6 space-y-3">
                    <div className="flex items-center gap-3 rounded-xl border border-blue-400/20 bg-blue-500/10 p-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/20 text-lg">
                        ✨
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          AI Agent
                        </p>
                        <p className="text-xs text-gray-400">
                          Processing request
                        </p>
                      </div>
                      <span className="ml-auto h-2 w-2 rounded-full bg-blue-400" />
                    </div>

                    <div className="ml-8 h-5 w-px bg-gradient-to-b from-blue-400 to-purple-400" />

                    <div className="flex items-center gap-3 rounded-xl border border-purple-400/20 bg-purple-500/10 p-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/20 text-lg">
                        ⚡
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          Automation
                        </p>
                        <p className="text-xs text-gray-400">
                          Executing workflow
                        </p>
                      </div>
                      <span className="ml-auto h-2 w-2 rounded-full bg-purple-400" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs text-gray-400">Powered by AI</span>
                    <span className="text-xs font-semibold text-blue-400">
                      NeuroAgentFlow
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          
{/* Quick Access */}
<section>
  <div className="mb-5">
    <h2 className="text-xl font-bold text-white">Quick Access</h2>
    <p className="mt-1 text-sm text-gray-400">
      Jump back into your AI workspace and tools.
    </p>
  </div>

  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

    {/* AI Agents */}
    <Link
      href="/agents"
      className="group rounded-2xl border border-white/10 bg-[#0B1730] p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/[0.05]"
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">
        🤖
      </div>
      <h3 className="font-semibold text-white">AI Agents</h3>
      <p className="mt-2 text-sm leading-6 text-gray-400">
        Create, manage and use your intelligent AI agents.
      </p>
      <p className="mt-5 text-sm font-medium text-blue-400 transition group-hover:translate-x-1">
        Explore Agents →
      </p>
    </Link>

    {/* AI Chat */}
    <Link
      href="/chat"
      className="group rounded-2xl border border-white/10 bg-[#0B1730] p-5 transition duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:bg-purple-500/[0.05]"
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-2xl">
        💬
      </div>
      <h3 className="font-semibold text-white">AI Chat</h3>
      <p className="mt-2 text-sm leading-6 text-gray-400">
        Chat with AI or select an agent for specialized tasks.
      </p>
      <p className="mt-5 text-sm font-medium text-purple-400 transition group-hover:translate-x-1">
        Start Chatting →
      </p>
    </Link>

    {/* Knowledge Base */}
    <Link
      href="/agents/rag"
      className="group rounded-2xl border border-white/10 bg-[#0B1730] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-cyan-500/[0.05]"
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl">
        📚
      </div>
      <h3 className="font-semibold text-white">Knowledge Base</h3>
      <p className="mt-2 text-sm leading-6 text-gray-400">
        Upload documents and get answers using your own data.
      </p>
      <p className="mt-5 text-sm font-medium text-cyan-400 transition group-hover:translate-x-1">
        Open Knowledge Base →
      </p>
    </Link>

    {/* Integrations */}
    <Link
      href="/integrations"
      className="group rounded-2xl border border-white/10 bg-[#0B1730] p-5 transition duration-300 hover:-translate-y-1 hover:border-green-500/40 hover:bg-green-500/[0.05]"
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-2xl">
        🔗
      </div>
      <h3 className="font-semibold text-white">Integrations</h3>
      <p className="mt-2 text-sm leading-6 text-gray-400">
        Connect your accounts and expand your automation workflow.
      </p>
      <p className="mt-5 text-sm font-medium text-green-400 transition group-hover:translate-x-1">
        Manage Integrations →
      </p>
    </Link>

  </div>
</section>


          {/* upgrade */}

          <div className="flex w-full items-center justify-between rounded-2xl border border-blue-500/15 bg-gradient-to-br from-[#0D155F] to-[#344DFB] p-4 shadow-xl">
            {/* Left Text */}
            <p className="text-sm text-white">
              Take your automation to the next level <br />
              Upgrade to Pro and unlock powerful features.
            </p>

            {/* Right Badge */}
            <p className="w-fit rounded-3xl bg-[#951FFA] px-3 py-2 text-sm font-semibold text-black">
              Upgrade Now →
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Page;

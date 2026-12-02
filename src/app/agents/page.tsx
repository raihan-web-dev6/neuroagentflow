import React from "react";
import Link from "next/link";
import { getServerSession } from "next-auth";
import DeleteAgentButton from "@/components/DeleteAgentButton";
import { redirect } from "next/navigation";
import {
  Bot,
  Plus,
  ArrowUpRight,
  Sparkles,
  Globe,
  Calculator,
  Mail,
  CalendarDays,
  MoreHorizontal,
  Workflow,
  Code2,
  FilePen,
  FileText,
  FileSearch,
} from "lucide-react";
import { Image as ImageIcon, Presentation } from "lucide-react";

import { authOptions } from "@/auth";
import connectDb from "@/lib/db";
import Agent from "@/models/Agent";

async function Page() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/login");
  }

  await connectDb();

  const agents = await Agent.find({
    userId: session.user.id,
  })
    .sort({ createdAt: -1 })
    .lean();

  const formattedAgents = agents.map((agent) => ({
    ...agent,
    _id: agent._id.toString(),
    createdAt: agent.createdAt.toISOString(),
  }));

  const toolIcons: Record<string, React.ElementType> = {
    "web-search": Globe,
    calculator: Calculator,
    "read-email": Mail,
    "send-email": Mail,
  };

  const toolLabels: Record<string, string> = {
    "web-search": "Web Search",
    calculator: "Calculator",
    "read-email": "Read Email",
    "send-email": "Send Email",
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030712] text-white">
      {/* Background Glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[150px]" />

      <div className="pointer-events-none absolute right-0 top-[45%] h-[350px] w-[350px] rounded-full bg-indigo-600/10 blur-[140px]" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:py-12">
        {/* Navbar */}
       <div className="mb-16 flex items-center justify-between">
  <Link href="/" className="flex items-center gap-3">
    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 ring-1 ring-blue-400/20">
      <Bot size={24} />
    </div>

    <div>
      <h2 className="text-lg font-semibold tracking-tight">
        NeuroAgentFlow
      </h2>
      <p className="text-xs text-gray-500">Agent Workspace</p>
    </div>
  </Link>

  <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
  <Link
    href="/chat"
    className="rounded-xl bg-white/[0.05] px-4 py-2.5 text-center text-sm font-medium text-gray-300 transition hover:bg-white/10 hover:text-white"
  >
    Back to Chat
  </Link>

  <Link
    href="/"
    className="rounded-xl bg-white/[0.05] px-4 py-2.5 text-center text-sm font-medium text-gray-300 transition hover:bg-white/10 hover:text-white"
  >
    Back to Dashboard
  </Link>
</div>
</div>

        {/* Page Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-500/[0.08] px-3 py-1.5 text-xs font-medium text-blue-400 ring-1 ring-blue-500/20">
              <Sparkles size={14} />
              Your AI Workspace
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              My Agents
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-6 text-gray-400 sm:text-base">
              Create, manage, and organize your intelligent AI agents from one
              workspace.
            </p>
          </div>

          <Link
            href="/createagents"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 hover:shadow-blue-500/30"
          >
            <Plus size={18} />
            Create Agent
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Stats */}
        <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white/[0.035] p-5 ring-1 ring-white/[0.08] backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">Total Agents</p>
              <Bot size={19} className="text-blue-400" />
            </div>

            <h2 className="mt-3 text-3xl font-bold tabular-nums">
              {formattedAgents.length}
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Agents created in your workspace
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.035] p-5 ring-1 ring-white/[0.08] backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">Active Agents</p>
              <Workflow size={19} className="text-emerald-400" />
            </div>

            <h2 className="mt-3 text-3xl font-bold tabular-nums">
              {formattedAgents.filter((agent) => agent.isActive).length}
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Currently enabled agents
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.035] p-5 ring-1 ring-white/[0.08] backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">Connected Tools</p>
              <Sparkles size={19} className="text-indigo-400" />
            </div>

            <h2 className="mt-3 text-3xl font-bold tabular-nums">
              {new Set(formattedAgents.flatMap((agent) => agent.tools)).size}
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Different tools across your agents
            </p>
          </div>
        </div>

        {/*default gocode agent */}

        <div className="mb-8">
          <h2 className="mb-4 text-lg font-semibold">Default Agents</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {/* GoCode */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20">
                  <Code2 size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">GoCode</h3>
                  <p className="text-xs text-gray-500">AI Coding Agent</p>
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <a
                  href="/agents/gocode"
                  className="flex items-center gap-1 text-sm text-blue-400 transition hover:text-violet-500"
                >
                  View Agent <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* PaperFlow */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20">
                  <FileText size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">PaperFlow</h3>
                  <p className="text-xs text-gray-500">Document Creation</p>
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <a
                  href="/agents/paperflow"
                  className="flex items-center gap-1 text-sm text-blue-400 transition hover:text-violet-500"
                >
                  View Agent <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* ImageForge */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 ring-1 ring-purple-500/20">
                  <ImageIcon size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">ImageForge</h3>
                  <p className="text-xs text-gray-500">AI Image Generation</p>
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <a
                  href="/agents/imageforge"
                  className="flex items-center gap-1 text-sm text-blue-400 transition hover:text-violet-500"
                >
                  View Agent <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* SlideForge */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 ring-1 ring-orange-500/20">
                  <Presentation size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">SlideForge</h3>
                  <p className="text-xs text-gray-500">AI Presentation Maker</p>
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <a
                  href="/agents/slideforge"
                  className="flex items-center gap-1 text-sm text-blue-400 transition hover:text-violet-500"
                >
                  View Agent <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* analizer */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 ring-1 ring-orange-500/20">
                  <FileSearch size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Analyzer</h3>
                  <p className="text-xs text-gray-500">AI image PDF analyzer</p>
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <a
                  href="/agents/rag"
                  className="flex items-center gap-1 text-sm text-blue-400 transition hover:text-violet-500"
                >
                  View Agent <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Agents Section */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">All Agents</h2>
            <p className="mt-1 text-xs text-gray-500">
              {formattedAgents.length} agents in your workspace
            </p>
          </div>
        </div>

        {/* Agent Cards */}
        {formattedAgents.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {formattedAgents.map((agent) => (
              <Link
                href={'/chat'}
                key={agent._id}
                className="group relative overflow-hidden rounded-2xl bg-white/[0.035] p-5 ring-1 ring-white/[0.08] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/[0.055] hover:ring-blue-500/30"
              >
                {/* Card Glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-600/10 blur-[65px] transition group-hover:bg-blue-500/20" />

                <div className="relative z-10">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20">
                      <Bot size={25} />
                    </div>

                    <div
                      className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        agent.isActive
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-gray-500/10 text-gray-400"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          agent.isActive ? "bg-emerald-400" : "bg-gray-400"
                        }`}
                      />
                      {agent.isActive ? "Active" : "Inactive"}
                    </div>
                  </div>
                  <DeleteAgentButton agentId={agent._id} />

                  <h3 className="truncate text-base font-semibold text-gray-100 transition group-hover:text-blue-400">
                    {agent.name}
                  </h3>

                  <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-gray-500">
                    {agent.instructions}
                  </p>

                  {/* Tools */}
                  <div className="mt-5">
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-gray-600">
                      Connected Tools
                    </p>

                    <div className="flex min-h-7 flex-wrap gap-2">
                      {agent.tools.length > 0 ? (
                        <>
                          {agent.tools.slice(0, 3).map((tool: string) => {
                            const Icon = toolIcons[tool] || Sparkles;

                            return (
                              <span
                                key={tool}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.05] px-2 py-1 text-[10px] text-gray-400"
                              >
                                <Icon size={12} />
                                {toolLabels[tool] || tool}
                              </span>
                            );
                          })}

                          {agent.tools.length > 3 && (
                            <span className="rounded-lg bg-white/[0.05] px-2 py-1 text-[10px] text-gray-400">
                              +{agent.tools.length - 3}
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="text-xs text-gray-600">
                          No tools selected
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                    <div className="flex items-center gap-2 text-[11px] text-gray-500">
                      <CalendarDays size={13} />
                      {new Date(agent.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>

                    <span className="flex items-center gap-1 text-xs font-medium text-blue-400 opacity-70 transition group-hover:gap-2 group-hover:opacity-100">
                      View Agent
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="relative overflow-hidden rounded-2xl bg-white/[0.025] px-6 py-16 text-center ring-1 ring-white/[0.08] backdrop-blur-xl">
            <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-72 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[90px]" />

            <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20">
              <Bot size={32} />
            </div>

            <h3 className="relative z-10 mt-6 text-xl font-semibold">
              No agents yet
            </h3>

            <p className="relative z-10 mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
              Your AI workspace is ready. Create your first agent and start
              building intelligent automations.
            </p>

            <Link
              href="createagents"
              className="relative z-10 mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              <Plus size={17} />
              Create Your First Agent
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Page;

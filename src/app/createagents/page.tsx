"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bot,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Globe,
  Calculator,
  Mail,
  Send,
  Sparkles,
  Loader2,
  Plus,
  X,
} from "lucide-react";

const availableTools = [
  {
    name: "web-search",
    title: "Web Search",
    description: "Search the internet and find real-time information.",
    icon: Globe,
    available: true,
  },
  {
    name: "calculator",
    title: "Calculator",
    description: "Perform mathematical calculations and solve problems.",
    icon: Calculator,
    available: false,
  },
  {
    name: "read-email",
    title: "Read Email",
    description: "Read and analyze emails from your connected inbox.",
    icon: Mail,
    available: false,
  },
  {
    name: "send-email",
    title: "Send Email",
    description: "Compose and send emails when needed.",
    icon: Send,
    available: false,
  },
];

function Page() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [instructions, setInstructions] = useState("");
  const [knowledgeBase, setKnowledgeBase] = useState("");
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const toggleTool = (toolName: string) => {
    setSelectedTools((prev) =>
      prev.includes(toolName)
        ? prev.filter((tool) => tool !== toolName)
        : [...prev, toolName]
    );
  };

  const handleCreateAgent = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    if (!name.trim() || !instructions.trim()) {
      setError("Agent name and instructions are required.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/agents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          instructions,
          knowledgeBase,
          tools: selectedTools,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create agent.");
      }

      if (!response.ok) {
  throw new Error(data.message || "Failed to create agent.");
}

router.push("/agents");
router.refresh();

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030712] text-white">
      {/* Background Glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[150px]" />

      <div className="pointer-events-none absolute right-0 top-[45%] h-[350px] w-[350px] rounded-full bg-indigo-600/10 blur-[140px]" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:py-12">

        {/* Top Navigation */}
        <div className="mb-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 ring-1 ring-blue-400/20">
              <Bot size={24} />
            </div>

            <div>
              <h2 className="text-lg font-semibold tracking-tight">
                NeuroAgentFlow
              </h2>
              <p className="text-xs text-gray-500">
                Agent Workspace
              </p>
            </div>
          </div>

          <Link
            href="/chat"
            className="group flex items-center gap-2 rounded-xl bg-white/[0.05] px-4 py-2.5 text-sm font-medium text-gray-300 transition hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to Chat
          </Link>
        </div>

        {/* Heading */}
        <div className="mb-9">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/[0.08] px-3 py-1.5 text-xs font-medium text-blue-400">
            <Sparkles size={14} />
            Create your AI assistant
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Create Agent
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400 sm:text-base">
            Build your own intelligent AI agent. Give it instructions,
            knowledge, and tools to automate your tasks.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleCreateAgent} className="space-y-7">

          {/* Agent Details */}
          <div className="rounded-2xl bg-white/[0.035] p-5 ring-1 ring-white/[0.08] backdrop-blur-xl sm:p-7">
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Agent Details</h2>
              <p className="mt-1 text-sm text-gray-500">
                Give your agent a name and define how it should behave.
              </p>
            </div>

            {/* Agent Name */}
            <div className="mb-6">
              <label
                htmlFor="agentName"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Agent Name <span className="text-blue-400">*</span>
              </label>

              <input
                id="agentName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Customer Support Agent"
                maxLength={100}
                className="w-full rounded-xl bg-[#080F20] px-4 py-3.5 text-sm text-white outline-none ring-1 ring-white/10 transition placeholder:text-gray-600 focus:ring-2 focus:ring-blue-500/60"
              />
            </div>

            {/* Instructions */}
            <div>
              <label
                htmlFor="instructions"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Instructions <span className="text-blue-400">*</span>
              </label>

              <textarea
                id="instructions"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Describe your agent's role, personality, responsibilities, and how it should respond..."
                rows={5}
                className="w-full resize-y rounded-xl bg-[#080F20] px-4 py-3.5 text-sm leading-6 text-white outline-none ring-1 ring-white/10 transition placeholder:text-gray-600 focus:ring-2 focus:ring-blue-500/60"
              />

              <p className="mt-2 text-xs text-gray-600">
                Clear instructions help your agent deliver better results.
              </p>
            </div>
          </div>

          {/* Knowledge Base */}
          <div className="rounded-2xl bg-white/[0.035] p-5 ring-1 ring-white/[0.08] backdrop-blur-xl sm:p-7">
            <div className="mb-6 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                <Sparkles size={20} />
              </div>

              <div>
                <h2 className="text-lg font-semibold">Knowledge Base</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Provide additional knowledge your agent should use.
                </p>
              </div>
            </div>

            <label
              htmlFor="knowledgeBase"
              className="mb-2 block text-sm font-medium text-gray-300"
            >
              Agent Knowledge
            </label>

            <textarea
              id="knowledgeBase"
              value={knowledgeBase}
              onChange={(e) => setKnowledgeBase(e.target.value)}
              placeholder="Add useful information, company details, FAQs, product information, or other context for your agent..."
              rows={5}
              className="w-full resize-y rounded-xl bg-[#080F20] px-4 py-3.5 text-sm leading-6 text-white outline-none ring-1 ring-white/10 transition placeholder:text-gray-600 focus:ring-2 focus:ring-blue-500/60"
            />

            <p className="mt-2 text-xs text-gray-600">
              You can leave this empty and add knowledge later.
            </p>
          </div>

          {/* Tools Selection */}
          <div className="rounded-2xl bg-white/[0.035] p-5 ring-1 ring-white/[0.08] backdrop-blur-xl sm:p-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Agent Tools</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Select the tools your agent can use.
                </p>
              </div>

              <span className="rounded-full bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-400">
                {selectedTools.length} selected
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {availableTools.map((tool) => {
                const Icon = tool.icon;
                const isSelected = selectedTools.includes(tool.name);

                return (
                  <button
  key={tool.name}
  type="button"
  onClick={() => tool.available && toggleTool(tool.name)}
  disabled={!tool.available}
  aria-pressed={isSelected}
  className={`group relative flex items-start gap-4 rounded-xl p-4 text-left transition duration-200 ${
    !tool.available
      ? "cursor-not-allowed bg-[#080F20]/60 opacity-60 ring-1 ring-white/[0.06]"
      : isSelected
        ? "bg-blue-500/[0.10] ring-1 ring-blue-500/50"
        : "bg-[#080F20] ring-1 ring-white/[0.08] hover:bg-white/[0.04] hover:ring-white/20"
  }`}
>
  <div
    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition ${
      isSelected
        ? "bg-blue-500/20 text-blue-400"
        : "bg-white/[0.05] text-gray-400"
    }`}
  >
    <Icon size={21} />
  </div>

  <div className="min-w-0 flex-1">
    <h3 className="text-sm font-semibold text-gray-200">
      {tool.title}
    </h3>

    <p className="mt-1 text-xs leading-5 text-gray-500">
      {tool.description}
    </p>

    {!tool.available && (
      <p className="mt-2 text-[11px] font-medium text-amber-400">
        Under development · Coming soon
      </p>
    )}
  </div>

  <div
    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition ${
      isSelected
        ? "bg-blue-500 text-white"
        : "ring-1 ring-white/20 text-transparent"
    }`}
  >
    <Check size={13} strokeWidth={3} />
  </div>
</button>
                );
              })}
            </div>

            {selectedTools.length > 0 && (
              <div className="mt-5 border-t border-white/[0.07] pt-5">
                <p className="mb-3 text-xs font-medium text-gray-400">
                  SELECTED TOOLS
                </p>

                <div className="flex flex-wrap gap-2">
                  {selectedTools.map((toolName) => {
                    const tool = availableTools.find(
                      (item) => item.name === toolName
                    );

                    return (
                      <span
                        key={toolName}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-500/10 px-3 py-2 text-xs font-medium text-blue-300 ring-1 ring-blue-500/20"
                      >
                        {tool?.title}

                        <button
                          type="button"
                          onClick={() => toggleTool(toolName)}
                          aria-label={`Remove ${tool?.title}`}
                          className="text-blue-300/60 transition hover:text-white"
                        >
                          <X size={13} />
                        </button>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400 ring-1 ring-red-500/20">
              {error}
            </div>
          )}

          {/* Create Button */}
          <div className="flex flex-col-reverse items-stretch justify-between gap-4 pb-8 sm:flex-row sm:items-center">
            <p className="text-xs text-gray-500">
              You can modify your agent settings later.
            </p>

            <button
              type="submit"
              disabled={loading}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 hover:shadow-blue-500/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Creating Agent...
                </>
              ) : (
                <>
                  <Plus size={18} />
                  Create Agent
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Page;
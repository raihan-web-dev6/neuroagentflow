"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Sparkles, Bot, Workflow, LayoutGrid, ChevronDown, LogOut, UserRound, Settings, Menu, Send, Plus, Paperclip, Globe, Loader2, MessageSquare, } from "lucide-react";

interface Agent {
  _id: string;
  name: string;
  isActive: boolean;
}

interface ChatImage {
  url: string;
  description?: string;
}

interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  content: string;
  images?: ChatImage[];
}

function Page() {
  const { data: session } = useSession();

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [agents, setAgents] = useState<Agent[]>([]);
  const [selectedAgent, setSelectedAgent] = useState("");
  const [agentsLoading, setAgentsLoading] = useState(true);

  const navigationOptions = [
    {
      name: "Agents",
      description: "Manage your AI agents",
      href: "/agents",
      icon: Bot,
    },
    {
      name: "Create Agent",
      description: "Create your new agent",
      href: "/createagents",
      icon: Workflow,
    },
    {
      name: "Integration",
      description: "Integrate with other tools",
      href: "/integrations",
      icon: LayoutGrid,
    },
  ];

  const userName = session?.user?.name || "User";
  const firstName = userName.split(" ")[0];
  const userEmail = session?.user?.email || "";
  const userImage = session?.user?.image;

  // Automatically scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Send message to AI
  
const handleSendMessage = async () => {
  const trimmedMessage = message.trim();

  if (!trimmedMessage || loading) return;

  const userMessage: ChatMessage = {
    id: Date.now(),
    role: "user",
    content: trimmedMessage,
  };

  setMessages((prev) => [...prev, userMessage]);
  setMessage("");
  setLoading(true);

  if (textareaRef.current) {
    textareaRef.current.style.height = "auto";
  }

  try {
    // Use the general chat graph when no agent is selected.
    // Use the agent graph when an agent is selected.
    const endpoint = selectedAgent
      ? "/api/agent-chat"
      : "/api/chat";

    const body = selectedAgent
      ? {
          agentId: selectedAgent,
          message: trimmedMessage,
        }
      : {
          message: trimmedMessage,
        };

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Chat request failed."
      );
    }

    // General chat API returns the response directly.
    // Agent chat API returns an object with message and images.
    const aiContent = selectedAgent
      ? typeof data.message === "string"
        ? data.message
        : JSON.stringify(data.message)
      : typeof data === "string"
        ? data
        : JSON.stringify(data);

    const aiMessage: ChatMessage = {
      id: Date.now() + 1,
      role: "assistant",
      content: aiContent,
      images: selectedAgent && Array.isArray(data.images)
        ? data.images.slice(0, 2)
        : [],
    };

    setMessages((prev) => [...prev, aiMessage]);

  } catch (error) {
    console.error("Chat Error:", error);

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now() + 1,
        role: "assistant",
        content:
          error instanceof Error
            ? error.message
            : "Sorry, something went wrong.",
      },
    ]);
  } finally {
    setLoading(false);
    textareaRef.current?.focus();
  }
};


  // Enter to send, Shift + Enter for new line
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Auto resize textarea
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);

    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 180)}px`;
  };

  const startNewChat = () => {
    if (loading) return;
    setMessages([]);
    setMessage("");
  };

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const response = await fetch("/api/agents");
        const data = await response.json();

        if (response.ok) {
          setAgents(data.agents || []);
        }
      } catch (error) {
        console.error("Failed to fetch agents:", error);
      } finally {
        setAgentsLoading(false);
      }
    };

    fetchAgents();
  }, []);

 

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#030712] text-white">
      {/* Background Glows */}
      <div className="pointer-events-none absolute -top-64 left-1/2 h-[550px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/[0.13] blur-[160px]" />

      <div className="pointer-events-none absolute right-0 top-[45%] h-[350px] w-[350px] rounded-full bg-indigo-600/[0.07] blur-[150px]" />

      {/* Navbar */}
      <nav className="relative z-50 flex h-20 shrink-0 items-center justify-between border-b border-white/[0.04] px-5 sm:px-8 lg:px-12">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 shadow-[0_0_25px_rgba(37,99,235,0.18)]">
            <Sparkles className="h-5 w-5 text-blue-400" />
          </div>

          <span className="text-lg font-semibold tracking-tight">
            NeuroAgent<span className="text-blue-400">Flow</span>
          </span>
        </Link>

        {/* Right Side */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* New Chat */}
          <button
            onClick={startNewChat}
            disabled={loading}
            title="New chat"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-400 transition hover:bg-blue-500/10 hover:text-blue-400 disabled:opacity-40"
          >
            <Plus size={21} />
          </button>

          {/* Navigation Dropdown */}
          <div className="group relative">
            <button
              type="button"
              aria-label="Open navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-xl text-gray-400 transition-all duration-300 hover:bg-blue-500/10 hover:text-blue-400"
            >
              <Menu size={22} />
            </button>

            <div className="invisible absolute right-0 top-full mt-2 w-64 translate-y-2 rounded-2xl bg-[#0b1426] p-2 opacity-0 shadow-[0_15px_50px_rgba(0,0,0,0.5)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="px-3 py-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Workspace
                </p>
              </div>

              {navigationOptions.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200 hover:bg-blue-500/10"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                      <Icon size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-200">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-gray-500">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Profile Dropdown */}
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-2.5 rounded-xl py-1.5 pl-1.5 pr-2 transition-all duration-300 hover:bg-white/[0.04]"
            >
              {userImage ? (
                <img
                  src={userImage}
                  alt={userName}
                  className="h-10 w-10 rounded-full border border-blue-400/30 object-cover"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-semibold text-white">
                  {userName.charAt(0).toUpperCase()}
                </div>
              )}

              <div className="hidden text-left sm:block">
                <p className="max-w-28 truncate text-sm font-medium text-gray-200">
                  {userName}
                </p>
                <p className="text-[11px] text-gray-500">My account</p>
              </div>

              <ChevronDown
                size={15}
                className="text-gray-500 transition-transform duration-200 group-hover:rotate-180"
              />
            </button>

            <div className="invisible absolute right-0 top-full mt-2 w-64 translate-y-2 rounded-2xl bg-[#0b1426] p-2 opacity-0 shadow-[0_15px_50px_rgba(0,0,0,0.5)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="border-b border-white/[0.06] px-3 py-3">
                <p className="truncate text-sm font-semibold text-white">
                  {userName}
                </p>
                <p className="mt-1 truncate text-xs text-gray-500">
                  {userEmail}
                </p>
              </div>

              <Link
                href="/profile"
                className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-300 transition hover:bg-blue-500/10 hover:text-blue-400"
              >
                <UserRound size={17} />
                My Profile
              </Link>

              <Link
                href="/term&privacy"
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-300 transition hover:bg-blue-500/10 hover:text-blue-400"
              >
                <Settings size={17} />
                Terms & Privacy
              </Link>

              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-red-400 transition hover:bg-red-500/10"
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Chat Area */}
      <section className="relative z-10 flex flex-1 flex-col overflow-hidden">
        {/* Welcome Screen */}
        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-5 pb-20 text-center">


            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-500/[0.08] px-3 py-1.5 text-xs font-medium text-blue-400 ring-1 ring-blue-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa]" />
              Your AI Workspace
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Hello, <span className="text-blue-400">{firstName}</span>
            </h1>

            <p className="mt-4 text-xl font-medium text-gray-300 sm:text-2xl">
              What can I help you with today?
            </p>

            <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
              Ask anything, explore ideas, solve problems, or start building
              something amazing with your AI assistant.
            </p>

            {/* Suggestion Cards */}
            <div className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                {
                  icon: MessageSquare,
                  title: "Explain something",
                  description: "Make complex topics simple",
                  prompt: "Explain how artificial intelligence works.",
                },
                {
                  icon: Workflow,
                  title: "Build something",
                  description: "Help me plan a project",
                  prompt: "Help me plan a new software project.",
                },
                {
                  icon: Globe,
                  title: "Explore ideas",
                  description: "Discover new possibilities",
                  prompt: "Give me some interesting technology ideas.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.title}
                    onClick={() => setMessage(item.prompt)}
                    className="group rounded-2xl bg-white/[0.025] p-4 text-left ring-1 ring-white/[0.07] transition duration-300 hover:-translate-y-1 hover:bg-blue-500/[0.06] hover:ring-blue-500/30"
                  >
                    <Icon
                      size={19}
                      className="mb-4 text-blue-400 transition group-hover:scale-110"
                    />

                    <p className="text-sm font-medium text-gray-200">
                      {item.title}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* Messages */
          <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-8">
            <div className="mx-auto flex max-w-3xl flex-col gap-8">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 sm:gap-4 ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {/* AI Avatar */}
                  {msg.role === "assistant" && (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20">
                      <Sparkles size={18} />
                    </div>
                  )}

                  {/* Message */}
                  
<div
  className={`max-w-[90%] min-w-0 rounded-2xl px-4 py-4 text-sm leading-7 sm:max-w-[85%] ${
    msg.role === "user"
      ? "rounded-br-md bg-blue-600 text-white shadow-lg shadow-blue-600/10"
      : "rounded-bl-md bg-[#0b1426] text-gray-200 ring-1 ring-white/[0.07]"
  }`}
>
  {msg.role === "user" ? (
    <p className="whitespace-pre-wrap break-words">
      {msg.content}
    </p>
  ) : (
    <div className="min-w-0 space-y-4 break-words">


      {/* Search Images */}
{msg.images && msg.images.length > 0 && (
  <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
    {msg.images.slice(0, 2).map((image, index) => (
      <a
        key={`${image.url}-${index}`}
        href={image.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block overflow-hidden rounded-xl border border-white/[0.08] bg-[#030712] transition hover:border-blue-500/40"
      >
        <img
          src={image.url}
          alt={
            image.description ||
            `Search result image ${index + 1}`
          }
          loading="lazy"
          referrerPolicy="no-referrer"
          className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />

        {image.description && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-3 pb-3 pt-8">
            <p className="line-clamp-2 text-xs font-medium text-white">
              {image.description}
            </p>
          </div>
        )}
      </a>
    ))}
  </div>
)}


      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ ...props }) => (
            <h1
              className="mb-4 mt-6 text-2xl font-bold tracking-tight text-white"
              {...props}
            />
          ),

          h2: ({ ...props }) => (
            <h2
              className="mb-3 mt-6 text-xl font-bold tracking-tight text-blue-300"
              {...props}
            />
          ),

          h3: ({ ...props }) => (
            <h3
              className="mb-2 mt-5 text-lg font-semibold text-blue-200"
              {...props}
            />
          ),

          p: ({ ...props }) => (
            <p
              className="my-3 leading-7 text-gray-300"
              {...props}
            />
          ),

          strong: ({ ...props }) => (
            <strong
              className="font-semibold text-white"
              {...props}
            />
          ),

          a: ({ ...props }) => (
            <a
              {...props}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all font-medium text-blue-400 underline decoration-blue-400/40 underline-offset-4 transition hover:text-blue-300 hover:decoration-blue-300"
            />
          ),

          ul: ({ ...props }) => (
            <ul
              className="my-3 ml-5 list-disc space-y-2 text-gray-300 marker:text-blue-400"
              {...props}
            />
          ),

          ol: ({ ...props }) => (
            <ol
              className="my-3 ml-5 list-decimal space-y-2 text-gray-300 marker:font-semibold marker:text-blue-400"
              {...props}
            />
          ),

          li: ({ ...props }) => (
            <li className="pl-1 leading-7" {...props} />
          ),

          blockquote: ({ ...props }) => (
            <blockquote
              className="my-4 border-l-2 border-blue-500 bg-blue-500/[0.06] py-2 pl-4 text-gray-300"
              {...props}
            />
          ),

          table: ({ ...props }) => (
            <div className="my-5 w-full overflow-x-auto rounded-xl border border-blue-500/20">
              <table
                className="w-full min-w-[520px] border-collapse text-left text-sm"
                {...props}
              />
            </div>
          ),

          thead: ({ ...props }) => (
            <thead
              className="bg-blue-500/[0.13] text-blue-300"
              {...props}
            />
          ),

          th: ({ ...props }) => (
            <th
              className="border-b border-blue-500/20 px-4 py-3 font-semibold"
              {...props}
            />
          ),

          td: ({ ...props }) => (
            <td
              className="border-b border-white/[0.06] px-4 py-3 text-gray-300"
              {...props}
            />
          ),

          tr: ({ ...props }) => (
            <tr
              className="transition hover:bg-white/[0.025]"
              {...props}
            />
          ),

          hr: () => (
            <hr className="my-5 border-white/10" />
          ),

          code: ({ className, children, ...props }) => (
            <code
              className={`rounded-md bg-blue-500/10 px-1.5 py-1 font-mono text-[13px] text-blue-300 ${className || ""}`}
              {...props}
            >
              {children}
            </code>
          ),

          pre: ({ ...props }) => (
            <pre
              className="my-4 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#030712] p-4 text-xs leading-6 text-gray-200"
              {...props}
            />
          ),
        }}
      >
        {msg.content}
      </ReactMarkdown>

    </div>
  )}
</div>


                  {/* User Avatar */}
                  {msg.role === "user" && (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-semibold">
                      {userImage ? (
                        <img
                          src={userImage}
                          alt={userName}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        userName.charAt(0).toUpperCase()
                      )}
                    </div>
                  )}
                </div>
              ))}

              {/* AI Loading */}
              {loading && (
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20">
                    <Sparkles size={18} />
                  </div>

                  <div className="flex items-center gap-2 rounded-2xl rounded-bl-md bg-white/[0.045] px-5 py-4 ring-1 ring-white/[0.06]">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-blue-400 [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-blue-400 [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-blue-400" />
                    <span className="ml-2 text-xs text-gray-500">
                      Thinking...
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>
        )}

        {/* Chat Input */}
        <div className="relative shrink-0 px-4 pb-5 pt-3 sm:px-8 sm:pb-7">
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#030712] via-[#030712]/90 to-transparent" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <div className="rounded-2xl border border-white/[0.09] bg-[#0b1220]/95 p-3 shadow-[0_10px_50px_rgba(0,0,0,0.3)] backdrop-blur-xl transition focus-within:border-blue-500/40 focus-within:shadow-[0_0_30px_rgba(37,99,235,0.08)]">
              <textarea
                ref={textareaRef}
                value={message}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="Message NeuroAgentFlow..."
                rows={1}
                disabled={loading}
                className="max-h-[180px] min-h-[44px] w-full resize-none bg-transparent px-2 py-3 text-sm leading-6 text-white outline-none placeholder:text-gray-500 disabled:opacity-60"
              />

              <div className="flex items-center justify-between px-1 pt-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled
                    title="Attachments coming soon"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-white/5 hover:text-gray-300 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Paperclip size={18} />
                  </button>

                  <div className="relative flex items-center">
                    <Bot size={16} className="mr-2 text-blue-400" />

                    <select
                      value={selectedAgent}
                      onChange={(e) => setSelectedAgent(e.target.value)}
                      disabled={agentsLoading}
                      className="max-w-[170px] cursor-pointer appearance-none bg-transparent py-2 pr-6 text-xs font-medium text-gray-300 outline-none transition hover:text-blue-400 disabled:opacity-50"
                    >
                      <option value="" className="bg-[#0b1426] text-gray-300">
                        {agentsLoading
                          ? "Loading agents..."
                          : "No agent selected"}
                      </option>

                      {agents
                        .filter((agent) => agent.isActive)
                        .map((agent) => (
                          <option
                            key={agent._id}
                            value={agent._id}
                            className="bg-[#0b1426] text-white"
                          >
                            {agent.name}
                          </option>
                        ))}
                    </select>

                    <ChevronDown
                      size={13}
                      className="pointer-events-none absolute right-1 text-gray-500"
                    />
                  </div>
                </div>

                <button
                  onClick={handleSendMessage}
                  disabled={!message.trim() || loading}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 hover:shadow-blue-500/30 disabled:cursor-not-allowed disabled:bg-gray-700/60 disabled:text-gray-500 disabled:shadow-none"
                  title="Send message"
                >
                  {loading ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Send size={17} />
                  )}
                </button>
              </div>
            </div>

            <p className="mt-3 text-center text-[10px] text-gray-600">
              NeuroAgentFlow can make mistakes. Verify important information.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Page;

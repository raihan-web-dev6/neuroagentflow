
"use client";

import { useState, type ReactNode, isValidElement, useEffect } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Send,
  Loader2,
  Code2,
  Copy,
  Check,
  User,
  ArrowLeft,
} from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import Link from "next/link";

type Message = {
  role: "user" | "assistant";
  content: string;
};

// Code block with copy button
function MarkdownCodeBlock({
  children,
  code,
  language,
}: {
  children: ReactNode;
  code: string;
  language: string;
}) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Could not copy code.");
    }
  };

  return (
    <div className="my-5 w-full min-w-0 overflow-hidden rounded-xl border border-white/10 bg-[#0d1117]">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#151b28] px-3 py-2 sm:px-4">
        <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-gray-300">
          <Code2 size={15} className="shrink-0 text-blue-400" />
          <span className="truncate">{language || "Code"}</span>
        </div>

        <button
          onClick={copyCode}
          className="shrink-0 rounded-md p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
          title="Copy code"
          aria-label="Copy code"
        >
          {copied ? (
            <Check size={16} className="text-green-400" />
          ) : (
            <Copy size={16} />
          )}
        </button>
      </div>

      <div className="w-full overflow-x-auto">
        {children}
      </div>
    </div>
  );
}

// Markdown formatting and syntax highlighting
const markdownComponents: Components = {
  pre({ children }) {
    let code = "";
    let language = "";

    if (isValidElement(children)) {
      const props = children.props as {
        children?: ReactNode;
        className?: string;
      };

      code = String(props.children ?? "").replace(/\n$/, "");
      language = props.className?.replace("language-", "") || "Code";
    }

    return (
      <MarkdownCodeBlock code={code} language={language}>
        {children}
      </MarkdownCodeBlock>
    );
  },

  code({ className, children, ...props }) {
    const match = /language-(\w+)/.exec(className || "");

    if (match) {
      return (
        <SyntaxHighlighter
          language={match[1]}
          style={oneDark}
          PreTag="div"
          customStyle={{
            margin: 0,
            padding: "20px",
            background: "#0d1117",
            fontSize: "13px",
            lineHeight: "1.8",
            minWidth: "100%",
          }}
          codeTagProps={{
            style: {
              fontFamily: "var(--font-mono), monospace",
            },
          }}
        >
          {String(children).replace(/\n$/, "")}
        </SyntaxHighlighter>
      );
    }

    return (
      <code
        className="break-words rounded bg-blue-500/10 px-1.5 py-0.5 font-mono text-blue-300"
        {...props}
      >
        {children}
      </code>
    );
  },
};

export default function GoCodePage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [conversationId] = useState(() => crypto.randomUUID());

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/gocode", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          conversationId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.response,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "Failed to get response.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const [loadingStage, setLoadingStage] = useState(0);

  useEffect(() => {
    if (!loading) {
      setLoadingStage(0);
      return;
    }

    setLoadingStage(0);

    const generatingTimer = setTimeout(() => {
      setLoadingStage(1);
    }, 4000);

    const finishingTimer = setTimeout(() => {
      setLoadingStage(2);
    }, 8000);

    return () => {
      clearTimeout(generatingTimer);
      clearTimeout(finishingTimer);
    };
  }, [loading]);

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#050914] text-white">

      {/* Background glow */}
      {messages.length === 0 && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-[30%] h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/15 blur-[100px] sm:h-[400px] sm:w-[400px] sm:blur-[130px]" />
          <div className="absolute left-1/2 top-[35%] h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[80px] sm:h-[220px] sm:w-[220px]" />
        </div>
      )}

      {/* Back Button */}
      <div className="relative z-10 px-3 pt-3 sm:px-5 md:px-6">
        <Link
          href="/agents"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-300/40 px-3 py-2 text-xs text-blue-300 transition hover:bg-blue-300/10 sm:px-4 sm:py-1.5 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Agents</span>
        </Link>
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center gap-3 border-b border-white/10 px-4 py-3 sm:px-6 sm:py-4">
        <div className="shrink-0 rounded-xl bg-blue-600/20 p-2 text-blue-400">
          <Code2 size={24} />
        </div>

        <div className="min-w-0">
          <h1 className="text-base font-bold sm:text-lg">GoCode</h1>
          <p className="text-xs text-gray-400">
            Your AI Coding Assistant
          </p>
        </div>
      </header>

      {/* Messages */}
      <section
        className={`relative z-10 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-3 py-5 sm:gap-8 sm:px-6 sm:py-8 md:px-10 lg:px-12 ${
          messages.length === 0
            ? "items-center justify-center"
            : ""
        }`}
      >

        {/* Welcome */}
        {messages.length === 0 && (
          <div className="relative flex w-full max-w-xl flex-col items-center justify-center py-6 text-center sm:py-10">
            <div className="absolute left-1/2 top-1/2 -z-10 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[70px] sm:h-64 sm:w-64" />

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-600/20 text-blue-400 shadow-lg shadow-purple-500/10 sm:h-16 sm:w-16">
              <Code2 size={32} />
            </div>

            <h2 className="mb-3 text-2xl font-bold sm:text-3xl">
              What are we building today?
            </h2>

            <p className="max-w-md px-2 text-sm leading-6 text-gray-400">
              Ask GoCode to write code, explain concepts,
              debug errors or help with your projects.
            </p>
          </div>
        )}

        {/* Conversation */}
        {messages.map((message, index) => (
          <div key={index} className="w-full min-w-0">
            {/* User message - right side */}
            {message.role === "user" ? (
              <div className="flex w-full justify-end">
                <div className="flex max-w-[95%] items-start gap-2 sm:max-w-[85%] sm:gap-3 md:max-w-[75%]">
                  <div className="min-w-0 break-words rounded-2xl bg-blue-600 px-3 py-3 text-sm leading-7 text-white sm:px-5">
                    <div className="whitespace-pre-wrap break-words">
                      {message.content}
                    </div>
                  </div>

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gray-300 sm:h-9 sm:w-9">
                    <User size={20} />
                  </div>
                </div>
              </div>
            ) : (

              /* AI response - centered */
              <div className="mx-auto w-full min-w-0 max-w-4xl">
                <div className="prose prose-invert max-w-none break-words text-sm text-gray-200 prose-headings:font-semibold prose-headings:text-white prose-p:leading-7 prose-a:text-blue-400 prose-strong:text-white prose-blockquote:border-blue-500 prose-li:marker:text-blue-400 sm:text-base">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={markdownComponents}
                  >
                    {message.content}
                  </ReactMarkdown>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Loading */}
        {loading && (
          <div className="mx-auto flex w-full max-w-4xl items-center gap-3 text-sm text-gray-400">
            <Loader2
              className="shrink-0 animate-spin text-blue-400"
              size={19}
            />

            <span
              key={loadingStage}
              className="animate-pulse transition-all duration-300"
            >
              {loadingStage === 0 && "GoCode is thinking..."}

              {loadingStage === 1 && "GoCode is generating..."}

              {loadingStage === 2 && "Just finishing..."}
            </span>
          </div>
        )}
      </section>

      {/* Input */}
      <footer
        className={`relative z-10 w-full ${
          messages.length === 0
            ? "border-t-0 bg-transparent"
            : "border-t border-white/10 bg-[#080F1E]"
        } px-3 pb-3 pt-3 sm:px-6 sm:pb-5 md:px-10 lg:px-12`}
      >
        <div
          className={`mx-auto flex w-full max-w-4xl items-end gap-2 rounded-2xl border border-white/10 bg-[#0C1425] p-2.5 shadow-lg shadow-black/10 sm:gap-3 sm:p-3 ${
            messages.length === 0
              ? "border-purple-400/20 shadow-purple-500/5"
              : ""
          }`}
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder="Ask GoCode to write some code..."
            rows={1}
            className="max-h-40 min-h-10 min-w-0 flex-1 resize-y bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-gray-500"
          />

          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className="shrink-0 rounded-xl bg-blue-600 p-2.5 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40 sm:p-3"
          >
            <Send size={18} />
          </button>
        </div>

        <p className="mt-2 px-2 text-center text-[10px] text-gray-500 sm:mt-3 sm:text-xs">
          GoCode can make mistakes. Review generated code before using it.
        </p>
      </footer>
    </main>
  );
}

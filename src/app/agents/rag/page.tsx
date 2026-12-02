
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Bot,
  FileText,
  Image as ImageIcon,
  Upload,
  Send,
  Trash2,
  Loader2,
  Paperclip,
  Sparkles,
  Plus,
  MessageSquare,
  Database,
  CheckCircle2,
  X,
  File,
  ShieldCheck,
  Search,
  ArrowDown,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

type RagFile = {
  id: string;
  name: string;
  type: "pdf" | "image";
  size: number;
};

type RagSource = {
  fileId: string;
  fileName: string;
  type: "pdf" | "image";
  pageNumber?: number;
  score: number;
  text: string;
};

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  sources?: RagSource[];
};

const suggestions = [
  {
    title: "Summarize my documents",
    description: "Get a clear overview of your uploaded files.",
    icon: FileText,
    prompt: "Summarize my uploaded documents.",
  },
  {
    title: "Find important information",
    description: "Discover the key points and details.",
    icon: Search,
    prompt: "What are the most important points in my uploaded documents?",
  },
  {
    title: "Ask about a specific topic",
    description: "Find answers from your knowledge base.",
    icon: MessageSquare,
    prompt: "What are the main topics covered in my documents?",
  },
];

function getUniqueSources(sources: RagSource[]) {
  const unique = new Map<string, RagSource>();

  for (const source of sources) {
    const key = [
      source.fileId,
      source.type,
      source.pageNumber ?? "image",
    ].join("-");

    const existing = unique.get(key);

    if (!existing || source.score > existing.score) {
      unique.set(key, source);
    }
  }

  return Array.from(unique.values()).sort(
    (a, b) => b.score - a.score
  );
}

function formatFileSize(size: number) {
  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} KB`;
  }

  return `${(size / 1024 / 1024).toFixed(2)} MB`;
}

function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="rag-markdown min-w-0 text-sm leading-7 text-slate-300">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="mb-4 mt-6 text-xl font-bold text-white first:mt-0">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mb-3 mt-6 text-lg font-bold text-white first:mt-0">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mb-2 mt-5 text-base font-semibold text-white">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="mb-4 last:mb-0">{children}</p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-white">
              {children}
            </strong>
          ),
          em: ({ children }) => (
            <em className="text-slate-200">{children}</em>
          ),
          ul: ({ children }) => (
            <ul className="mb-4 ml-5 list-disc space-y-2 marker:text-blue-400">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-4 ml-5 list-decimal space-y-2 marker:text-blue-400">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="pl-1">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="my-4 border-l-2 border-blue-500 pl-4 text-slate-400">
              {children}
            </blockquote>
          ),
          hr: () => <hr className="my-5 border-white/10" />,
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 underline decoration-blue-400/30 underline-offset-4 hover:text-blue-300"
            >
              {children}
            </a>
          ),
          code: ({ className, children }) => {
            const isBlock = Boolean(className);

            return (
              <code
                className={
                  isBlock
                    ? "font-mono text-xs text-blue-200"
                    : "rounded-md border border-white/10 bg-white/10 px-1.5 py-0.5 font-mono text-xs text-blue-200"
                }
              >
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="my-4 overflow-x-auto rounded-xl border border-white/10 bg-[#050b18] p-4">
              {children}
            </pre>
          ),
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full border-collapse text-left text-xs">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-white/[0.06] text-slate-200">
              {children}
            </thead>
          ),
          th: ({ children }) => (
            <th className="border-b border-white/10 px-4 py-3 font-semibold">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-b border-white/[0.06] px-4 py-3 text-slate-300">
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

function SourceCards({ sources }: { sources: RagSource[] }) {
  const uniqueSources = useMemo(
    () => getUniqueSources(sources),
    [sources]
  );

  if (!uniqueSources.length) return null;

  return (
    <div className="mt-5 border-t border-white/[0.07] pt-4">
      <div className="mb-3 flex items-center gap-2">
        <div className="rounded-lg bg-blue-500/10 p-1.5 text-blue-400">
          <Database size={14} />
        </div>

        <p className="text-xs font-semibold text-slate-300">
          Sources used
        </p>

        <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-slate-500">
          {uniqueSources.length}
        </span>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {uniqueSources.map((source, index) => (
          <details
            key={`${source.fileId}-${source.pageNumber ?? "image"}`}
            className="group overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.025] transition hover:border-blue-500/20"
          >
            <summary className="flex cursor-pointer list-none items-center gap-3 p-3">
              <div className="shrink-0 rounded-lg bg-blue-500/10 p-2 text-blue-400">
                {source.type === "pdf" ? (
                  <FileText size={17} />
                ) : (
                  <ImageIcon size={17} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-slate-200">
                  {source.fileName}
                </p>

                <p className="mt-1 text-[10px] text-slate-500">
                  {source.type === "pdf"
                    ? `Page ${source.pageNumber ?? "N/A"}`
                    : "Image source"}
                  {" · "}
                  Source {index + 1}
                </p>
              </div>

              <ArrowDown
                size={14}
                className="shrink-0 text-slate-500 transition group-open:rotate-180"
              />
            </summary>

            {source.text && (
              <div className="border-t border-white/[0.06] px-3 py-3">
                <p className="line-clamp-5 whitespace-pre-wrap text-[11px] leading-5 text-slate-400">
                  {source.text}
                </p>
              </div>
            )}
          </details>
        ))}
      </div>
    </div>
  );
}

export default function RagAgentPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [files, setFiles] = useState<RagFile[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [sending, setSending] = useState(false);
  const [deletingFile, setDeletingFile] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loadingFiles, setLoadingFiles] = useState(true);

  async function loadFiles() {
    try {
      const response = await fetch("/api/rag/files");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load files.");
      }

      if (data.success) {
        setFiles(data.files);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load your uploaded files."
      );
    } finally {
      setLoadingFiles(false);
    }
  }

  useEffect(() => {
    loadFiles();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, sending]);

  function handleFileSelection(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const selected = Array.from(event.target.files ?? []);

    setSelectedFiles((previous) => {
      const combined = [...previous];

      for (const file of selected) {
        const alreadySelected = combined.some(
          (item) =>
            item.name === file.name &&
            item.size === file.size &&
            item.lastModified === file.lastModified
        );

        if (!alreadySelected && combined.length < 5) {
          combined.push(file);
        }
      }

      return combined;
    });

    event.target.value = "";
  }

  function removeSelectedFile(index: number) {
    setSelectedFiles((previous) =>
      previous.filter((_, i) => i !== index)
    );
  }

  async function handleUpload() {
    if (!selectedFiles.length || uploading) return;

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();

      selectedFiles.forEach((file) => {
        formData.append("files", file);
      });

      const response = await fetch("/api/rag/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Upload failed.");
      }

      const uploadedCount = data.files?.length ?? selectedFiles.length;
      const chunksCreated = data.chunksCreated ?? 0;

      setSelectedFiles([]);
      await loadFiles();

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: `**Your documents are ready!**\n\nSuccessfully processed **${uploadedCount} file(s)** and created **${chunksCreated} knowledge chunks**. You can now ask questions about your uploaded content.`,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Upload failed."
      );
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(fileId: string) {
    const confirmed = window.confirm(
      "Delete this file and its knowledge vectors?"
    );

    if (!confirmed || deletingFile) return;

    setDeletingFile(fileId);
    setError("");

    try {
      const response = await fetch(
        `/api/rag/files/${fileId}`,
        { method: "DELETE" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed.");
      }

      setFiles((previous) =>
        previous.filter((file) => file.id !== fileId)
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Delete failed."
      );
    } finally {
      setDeletingFile(null);
    }
  }

  async function handleSend(questionOverride?: string) {
    const question = (questionOverride ?? message).trim();

    if (!question || sending) return;

    setMessage("");
    setError("");

    setMessages((previous) => [
      ...previous,
      { role: "user", content: question },
    ]);

    setSending(true);

    try {
      const response = await fetch("/api/rag/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: question }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Chat failed.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: data.answer,
          sources: data.sources ?? [],
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#030712] text-white lg:flex-row">
      <Link
        href="/agents"
        className="mb-5 flex w-fit cursor-pointer items-center gap-2 text-sm text-slate-400 transition hover:text-slate-200"
      >
        <ArrowLeft />
      </Link>
      {/* Sidebar */}
      <aside className="flex w-full shrink-0 flex-col border-b border-white/[0.07] bg-[#080f20] lg:min-h-screen lg:w-[330px] lg:border-b-0 lg:border-r">
        {/* Brand */}
        <div className="flex items-center gap-3 border-b border-white/[0.07] px-5 py-5">
          <div className="rounded-xl border border-blue-400/20 bg-blue-500/10 p-2.5 text-blue-400">
            <Bot size={22} />
          </div>

          <div className="min-w-0">
            <h1 className="text-base font-bold tracking-tight">
              Knowledge Base
            </h1>
            <p className="mt-0.5 text-[11px] text-slate-500">
              NeuroAgentFlow workspace
            </p>
          </div>

          <div className="ml-auto rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-1 text-[10px] font-medium text-emerald-400">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Ready
            </span>
          </div>
        </div>

        <div className="flex-1 space-y-6 p-5">
          {/* Upload */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Add knowledge
              </h2>

              <span className="text-[10px] text-slate-600">
                Up to 5 files
              </span>
            </div>

            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="group flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-[#0b1528] px-4 py-7 text-center transition hover:border-blue-500/60 hover:bg-blue-500/[0.04] disabled:opacity-50"
            >
              <div className="mb-3 rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-blue-400 transition group-hover:scale-105">
                <Upload size={22} />
              </div>

              <span className="text-sm font-semibold text-slate-200">
                Choose your documents
              </span>

              <span className="mt-1.5 text-[11px] text-slate-500">
                PDF, JPG, PNG, WEBP
              </span>

              <span className="mt-1 text-[10px] text-slate-600">
                Maximum 10 MB per file
              </span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png,.webp"
              onChange={handleFileSelection}
              className="hidden"
            />
          </div>

          {/* Selected files */}
          {selectedFiles.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold text-slate-300">
                  Selected files
                </h3>

                <span className="text-[10px] text-blue-400">
                  {selectedFiles.length}/5
                </span>
              </div>

              <div className="space-y-2">
                {selectedFiles.map((file, index) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] p-2.5"
                  >
                    <div className="rounded-lg bg-blue-500/10 p-2 text-blue-400">
                      {file.type === "application/pdf" ? (
                        <FileText size={15} />
                      ) : (
                        <ImageIcon size={15} />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-medium text-slate-300">
                        {file.name}
                      </p>

                      <p className="mt-0.5 text-[10px] text-slate-600">
                        {formatFileSize(file.size)}
                      </p>
                    </div>

                    <button
                      onClick={() => removeSelectedFile(index)}
                      disabled={uploading}
                      className="rounded-md p-1.5 text-slate-500 transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
                      aria-label={`Remove ${file.name}`}
                    >
                      <X size={15} />
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={handleUpload}
                disabled={uploading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {uploading ? (
                  <>
                    <Loader2 className="animate-spin" size={16} />
                    Processing documents...
                  </>
                ) : (
                  <>
                    <Upload size={16} />
                    Upload and process
                  </>
                )}
              </button>

              {uploading && (
                <p className="text-center text-[10px] leading-5 text-slate-500">
                  Extracting content and creating embeddings. Please wait.
                </p>
              )}
            </div>
          )}

          {/* Knowledge files */}
          <div className="border-t border-white/[0.07] pt-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Your knowledge
              </h2>

              <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-[10px] font-medium text-blue-400">
                {files.length} files
              </span>
            </div>

            <div className="max-h-[360px] space-y-2 overflow-y-auto pr-1">
              {loadingFiles ? (
                <div className="flex items-center justify-center gap-2 py-7 text-xs text-slate-500">
                  <Loader2 size={15} className="animate-spin" />
                  Loading documents...
                </div>
              ) : files.length > 0 ? (
                files.map((file) => (
                  <div
                    key={file.id}
                    className="group flex items-center gap-3 rounded-xl border border-transparent bg-white/[0.025] p-3 transition hover:border-white/[0.08] hover:bg-white/[0.045]"
                  >
                    <div className="shrink-0 rounded-lg border border-blue-500/10 bg-blue-500/10 p-2 text-blue-400">
                      {file.type === "pdf" ? (
                        <FileText size={17} />
                      ) : (
                        <ImageIcon size={17} />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-slate-300">
                        {file.name}
                      </p>

                      <div className="mt-1 flex items-center gap-1.5 text-[10px] text-slate-600">
                        <span>{formatFileSize(file.size)}</span>
                        <span>·</span>
                        <span className="capitalize">{file.type}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDelete(file.id)}
                      disabled={deletingFile === file.id}
                      className="rounded-lg p-2 text-slate-600 opacity-100 transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50 sm:opacity-0 sm:group-hover:opacity-100"
                      aria-label={`Delete ${file.name}`}
                    >
                      {deletingFile === file.id ? (
                        <Loader2 size={15} className="animate-spin" />
                      ) : (
                        <Trash2 size={15} />
                      )}
                    </button>
                  </div>
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-white/[0.08] px-4 py-7 text-center">
                  <File size={22} className="mx-auto mb-2 text-slate-600" />
                  <p className="text-xs text-slate-400">
                    No documents yet
                  </p>
                  <p className="mt-1 text-[10px] text-slate-600">
                    Upload a PDF or image to get started.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar footer */}
        <div className="border-t border-white/[0.07] p-5">
          <div className="flex items-start gap-2.5">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-emerald-400" />

            <div>
              <p className="text-[11px] font-medium text-slate-300">
                Private knowledge base
              </p>
              <p className="mt-1 text-[10px] leading-5 text-slate-600">
                Your documents are associated with your account.
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main chat workspace */}
      <section className="flex min-h-[75vh] min-w-0 flex-1 flex-col lg:min-h-screen">
        {/* Header */}
        <header className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-4 md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-2.5 text-blue-400">
              <MessageSquare size={19} />
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-sm font-semibold text-white">
                Chat with your files
              </h2>

              <p className="mt-1 truncate text-[11px] text-slate-500">
                Ask questions about your uploaded knowledge
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/[0.08] px-3 py-2">
            <Sparkles size={13} className="text-blue-400" />
            <span className="hidden text-[11px] font-medium text-blue-300 sm:inline">
              Gemini RAG
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-7 md:px-8">
          <div className="mx-auto max-w-4xl space-y-8">
            {/* Welcome screen */}
            {messages.length === 0 && (
              <div className="flex min-h-[55vh] flex-col items-center justify-center py-10 text-center">
                <div className="relative mb-6">
                  <div className="absolute inset-0 rounded-3xl bg-blue-500/20 blur-2xl" />

                  <div className="relative rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/15 to-indigo-500/5 p-6 text-blue-400">
                    <Bot size={38} strokeWidth={1.5} />
                  </div>
                </div>

                <span className="mb-3 rounded-full border border-blue-500/20 bg-blue-500/[0.07] px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest text-blue-400">
                  Your AI knowledge assistant
                </span>

                <h3 className="max-w-xl text-2xl font-bold tracking-tight text-white md:text-3xl">
                  Your knowledge,
                  <span className="text-blue-400"> one conversation away.</span>
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-7 text-slate-500">
                  Upload PDFs or images and ask questions about their
                  contents. Your AI assistant will search your documents
                  and provide answers with source references.
                </p>

                <div className="mt-9 grid w-full max-w-2xl gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
                  {suggestions.map((suggestion) => {
                    const Icon = suggestion.icon;

                    return (
                      <button
                        key={suggestion.title}
                        onClick={() => handleSend(suggestion.prompt)}
                        disabled={sending || files.length === 0}
                        className="group rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 text-left transition hover:border-blue-500/30 hover:bg-blue-500/[0.04] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <div className="mb-4 inline-flex rounded-lg bg-blue-500/10 p-2 text-blue-400 transition group-hover:bg-blue-500/20">
                          <Icon size={17} />
                        </div>

                        <p className="text-xs font-semibold text-slate-200">
                          {suggestion.title}
                        </p>

                        <p className="mt-1.5 text-[11px] leading-5 text-slate-500">
                          {suggestion.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {files.length === 0 && (
                  <p className="mt-6 flex items-center gap-2 text-[11px] text-slate-500">
                    <Upload size={13} />
                    Upload documents to start a conversation.
                  </p>
                )}
              </div>
            )}

            {/* Chat messages */}
            {messages.map((chat, index) => (
              <div
                key={index}
                className={`flex gap-3 ${
                  chat.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {chat.role === "assistant" && (
                  <div className="mt-1 h-9 w-9 shrink-0 rounded-xl border border-blue-500/20 bg-blue-500/10 p-2 text-blue-400">
                    <Bot size={18} />
                  </div>
                )}

                <div
                  className={`min-w-0 ${
                    chat.role === "user"
                      ? "max-w-[88%] md:max-w-[75%]"
                      : "max-w-[92%] flex-1 md:max-w-[85%]"
                  }`}
                >
                  {chat.role === "user" ? (
                    <div className="rounded-2xl rounded-tr-sm bg-blue-600 px-4 py-3 text-sm leading-7 text-white shadow-lg shadow-blue-950/20">
                      <p className="whitespace-pre-wrap">{chat.content}</p>
                    </div>
                  ) : (
                    <div className="min-w-0 rounded-2xl rounded-tl-sm border border-white/[0.08] bg-[#0b1528] p-4 md:p-5">
                      <div className="mb-4 flex items-center gap-2">
                        <span className="text-xs font-semibold text-slate-200">
                          Knowledge Assistant
                        </span>

                        <span className="rounded-full bg-blue-500/10 px-2 py-0.5 text-[9px] font-medium text-blue-400">
                          AI response
                        </span>
                      </div>

                      <MarkdownContent content={chat.content} />

                      {chat.sources && chat.sources.length > 0 && (
                        <SourceCards sources={chat.sources} />
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Loading */}
            {sending && (
              <div className="flex items-start gap-3">
                <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-2 text-blue-400">
                  <Bot size={18} />
                </div>

                <div className="rounded-2xl rounded-tl-sm border border-white/[0.08] bg-[#0b1528] px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Loader2
                      size={15}
                      className="animate-spin text-blue-400"
                    />

                    <span className="text-xs text-slate-400">
                      Searching your knowledge base...
                    </span>
                  </div>

                  <div className="mt-3 flex gap-1">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400 [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400 [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mx-auto mb-3 flex w-full max-w-4xl items-center gap-2 px-4 md:px-8">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/[0.07] px-3 py-2.5 text-xs text-red-400">
              <X size={15} className="shrink-0" />
              <span>{error}</span>
            </div>

            <button
              onClick={() => setError("")}
              className="rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-white"
              aria-label="Dismiss error"
            >
              <X size={15} />
            </button>
          </div>
        )}

        {/* Input */}
        <div className="border-t border-white/[0.07] bg-[#050b18]/80 p-4 md:p-6">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-end gap-2 rounded-2xl border border-white/[0.09] bg-[#0b1528] p-2.5 transition focus-within:border-blue-500/40 focus-within:shadow-lg focus-within:shadow-blue-950/10">
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="mb-1 rounded-lg p-2 text-slate-500 transition hover:bg-white/[0.06] hover:text-blue-400 disabled:opacity-50"
                aria-label="Attach files"
              >
                <Paperclip size={19} />
              </button>

              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask anything about your uploaded documents..."
                rows={1}
                disabled={sending}
                className="max-h-36 min-h-10 flex-1 resize-y bg-transparent px-1 py-2.5 text-sm text-white outline-none placeholder:text-slate-600 disabled:opacity-50"
              />

              <button
                onClick={() => handleSend()}
                disabled={!message.trim() || sending}
                className="mb-0.5 rounded-xl bg-blue-600 p-2.5 text-white shadow-lg shadow-blue-950/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Send message"
              >
                {sending ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[10px] text-slate-600">
              <Sparkles size={11} />
              <span>
                AI responses are based on retrieved document content.
              </span>
              <span className="hidden sm:inline">·</span>
              <span>Verify important information against original files.</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}


"use client";

import { useEffect, useState } from "react";
import {
  FileText,
  Sparkles,
  Download,
  Loader2,
  FileDown,
  Bot,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

function Page() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  // Clean up old PDF URLs
  useEffect(() => {
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);

  // Generate PDF
  const handleGenerate = async () => {
    if (!message.trim()) {
      setError("Please enter a document prompt.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setPdfUrl(null);

      const response = await fetch("/api/paperflow", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          conversationId: crypto.randomUUID(),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "PDF generation failed.");
      }

      const blob = await response.blob();

      const url = URL.createObjectURL(blob);

      setPdfUrl(url);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  // Download PDF manually
  const handleDownload = () => {
    if (!pdfUrl) return;

    const link = document.createElement("a");

    link.href = pdfUrl;
    link.download = "paperflow-document.pdf";

    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#080D1A] text-white md:flex-row">
      <Link
        href="/agents"
        className="mb-2 ml-4 mt-3 flex w-fit shrink-0 cursor-pointer items-center gap-2 text-sm text-slate-400 transition hover:text-slate-200 md:absolute md:z-20 md:mb-0 md:ml-5 md:mt-4"
      >
        <ArrowLeft />
      </Link>

      {/* LEFT SIDEBAR */}
      <aside className="flex w-full min-w-0 flex-col border-b border-white/10 bg-[#0B1220] p-4 sm:p-5 md:min-h-screen md:w-[320px] md:shrink-0 md:border-b-0 md:border-r md:p-5 lg:w-[360px] lg:p-6">

        {/* Logo */}
        <div className="mb-6 flex items-center gap-3 md:mb-10 md:mt-10">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
            <FileText size={24} />
          </div>

          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-wide">
              PaperFlow
            </h1>
            <p className="text-[10px] font-medium tracking-[2px] text-blue-400">
              AI DOCUMENT GENERATOR
            </p>
          </div>
        </div>

        {/* Prompt section */}
        <div className="space-y-4">

          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <Sparkles size={18} className="shrink-0 text-blue-400" />
              Create a document
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              Describe the document you want PaperFlow to create.
            </p>
          </div>

          {/* Textarea */}
          <div className="rounded-xl border border-white/10 bg-[#080D1A] p-3 transition focus-within:border-blue-500/60">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Example: Create a professional report about Artificial Intelligence with an introduction, applications, advantages and conclusion..."
              rows={9}
              disabled={loading}
              className="w-full resize-none bg-transparent text-sm leading-7 text-white outline-none placeholder:text-gray-600 disabled:opacity-50"
            />

            <div className="flex flex-wrap justify-between gap-2 border-t border-white/10 pt-3">
              <span className="text-xs text-gray-500">
                AI-powered generation
              </span>

              <span className="text-xs text-gray-500">
                {message.length} characters
              </span>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="break-words rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Generate button */}
          <button
            onClick={handleGenerate}
            disabled={loading || !message.trim()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Generating PDF...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Generate PDF
              </>
            )}
          </button>

        </div>

        {/* Bottom info */}
        <div className="mt-6 hidden border-t border-white/10 pt-5 md:mt-auto md:block">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Bot size={17} className="text-blue-400" />
            Powered by PaperFlow AI
          </div>

          <p className="mt-2 text-xs leading-5 text-gray-600">
            Generate professional documents with AI and export them as PDFs.
          </p>
        </div>

      </aside>

      {/* RIGHT PDF WORKSPACE */}
      <main className="flex min-h-[600px] min-w-0 flex-1 flex-col p-3 sm:p-4 md:min-h-screen md:p-5 lg:p-7">

        {/* Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 sm:mb-6">

          <div className="min-w-0">
            <h2 className="text-xl font-semibold">
              Document Workspace
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Preview your generated document here.
            </p>
          </div>

          {/* Download button */}
          {pdfUrl && (
            <button
              onClick={handleDownload}
              className="flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-3 py-2.5 text-sm font-semibold transition hover:bg-blue-500 sm:px-4"
            >
              <Download size={17} />
              Download PDF
            </button>
          )}

        </div>

        {/* PDF Preview Area */}
        <div className="flex min-h-[400px] w-full min-w-0 flex-1 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#111827] sm:min-h-[500px] md:min-h-0">

          {/* Initial state */}
          {!loading && !pdfUrl && (
            <div className="flex max-w-sm flex-col items-center px-4 py-8 text-center sm:px-6">

              <div className="mb-6 flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10">
                <FileText size={38} className="text-blue-400" />
              </div>

              <h3 className="text-xl font-semibold">
                Your document appears here
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Enter a prompt on the left and generate your first PDF.
                Your document will appear here when it's ready.
              </p>

            </div>
          )}

          {/* Loading state */}
          {loading && (
            <div className="flex flex-col items-center px-4 py-8 text-center sm:px-6">

              <div className="relative mb-7 flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10">
                <FileText size={36} className="text-blue-400" />

                <Loader2
                  size={23}
                  className="absolute -right-2 -top-2 animate-spin text-blue-400"
                />
              </div>

              <h3 className="text-xl font-semibold">
                Generating your document
              </h3>

              <p className="mt-3 text-sm text-gray-400">
                PaperFlow AI is writing and formatting your PDF...
              </p>

              <div className="mt-7 h-1.5 w-52 max-w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-1/2 animate-pulse rounded-full bg-blue-500" />
              </div>

              <p className="mt-3 text-xs text-gray-600">
                This may take a few moments.
              </p>

            </div>
          )}

          {/* PDF Preview */}
          {!loading && pdfUrl && (
            <iframe
              key={pdfUrl}
              src={pdfUrl}
              title="PaperFlow PDF Preview"
              className="h-[600px] w-full self-stretch bg-white sm:h-[700px] md:h-full"
            />
          )}

        </div>

        {/* Footer */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
          <span>PaperFlow AI Workspace</span>

          <span>
            {pdfUrl ? "PDF ready" : loading ? "Processing..." : "No document yet"}
          </span>
        </div>

      </main>

    </div>
  );
}

export default Page;

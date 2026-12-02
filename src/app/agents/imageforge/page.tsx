
"use client";

import { useEffect, useState } from "react";
import {
  Image as ImageIcon,
  Sparkles,
  Download,
  Loader2,
  WandSparkles,
  RefreshCw,
  AlertCircle,
  ArrowUp,
  Plus,
  Maximize2,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

const suggestions = [
  "A futuristic city with glowing blue skyscrapers",
  "A cinematic mountain landscape at golden hour",
  "A cute robot in a beautiful flower garden",
  "A professional 3D illustration of an AI brain",
];

export default function ImageForgePage() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, [imageUrl]);

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setError("");
    setImageUrl(null);

    try {
      const response = await fetch("/api/imageforge", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Image generation failed.");
      }

      const blob = await response.blob();
      setImageUrl(URL.createObjectURL(blob));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!imageUrl) return;

    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = "imageforge-generated.jpg";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <main className="min-h-screen bg-[#050814] text-white">
      <Link
        href="/agents"
        className="mb-5 flex w-fit cursor-pointer items-center gap-2 text-sm text-slate-400 transition hover:text-slate-200"
      >
        <ArrowLeft />
      </Link>
      <div className="mx-auto flex min-h-screen max-w-[1700px] flex-col px-4 sm:px-7 lg:px-10">

        {/* TOP NAVIGATION */}
        <header className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/[0.07]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
              <WandSparkles size={21} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight">
                ImageForge
              </h1>
              <p className="text-[10px] font-medium tracking-[0.2em] text-gray-500">
                CREATIVE STUDIO
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] px-4 py-2 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-xs text-gray-400">
              FLUX.1 schnell
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <ImageIcon size={16} />
            <span>AI Image Generator</span>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <section className="flex flex-1 flex-col items-center py-8 sm:py-10">

          {/* TITLE */}
          <div className="mb-8 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/[0.07] px-3 py-1.5 text-xs text-blue-300">
              <Sparkles size={13} />
              Create something extraordinary
            </div>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Imagine it.{" "}
              <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                Generate it.
              </span>
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Turn your ideas into stunning AI-generated artwork.
            </p>
          </div>

          {/* IMAGE CANVAS */}
          <div className="relative flex min-h-[360px] w-full max-w-[1050px] flex-1 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090F20] p-5 sm:min-h-[430px] sm:p-8">

            {/* BACKGROUND GLOW */}
            <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-600/[0.10] blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-violet-600/[0.08] blur-[120px]" />

            {loading ? (
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="relative mb-7 flex h-24 w-24 items-center justify-center rounded-3xl border border-blue-400/20 bg-blue-500/[0.08]">
                  <div className="absolute inset-0 animate-pulse rounded-3xl bg-blue-500/10 blur-xl" />
                  <Loader2
                    size={42}
                    className="relative animate-spin text-blue-400"
                  />
                </div>

                <h3 className="text-xl font-semibold">
                  Creating your masterpiece
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
                  Our AI is transforming your description into
                  an image. Please wait a moment.
                </p>

                <div className="mt-7 h-1.5 w-48 overflow-hidden rounded-full bg-white/[0.07]">
                  <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
                </div>
              </div>
            ) : imageUrl ? (
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-center">
                <div className="group relative max-h-[650px] max-w-full">
                  <img
                    src={imageUrl}
                    alt="AI generated artwork"
                    className="max-h-[650px] max-w-full rounded-xl object-contain shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
                  />

                  <div className="absolute right-3 top-3 flex gap-2 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={handleDownload}
                      title="Download image"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-black/70 text-white backdrop-blur transition hover:bg-blue-600"
                    >
                      <Download size={17} />
                    </button>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <span className="flex items-center gap-2 text-sm text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Image generated successfully
                  </span>

                  <button
                    type="button"
                    onClick={handleDownload}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium transition hover:bg-blue-500"
                  >
                    <Download size={16} />
                    Download
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative z-10 flex max-w-md flex-col items-center text-center">
                <div className="relative mb-7 flex h-28 w-28 items-center justify-center rounded-[30px] border border-blue-400/20 bg-gradient-to-br from-blue-500/[0.12] to-violet-500/[0.08]">
                  <div className="absolute inset-0 rounded-[30px] bg-blue-500/[0.06] blur-xl" />
                  <ImageIcon
                    size={48}
                    strokeWidth={1.3}
                    className="relative text-blue-300"
                  />
                  <div className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#111A30] text-violet-300">
                    <Sparkles size={17} />
                  </div>
                </div>

                <h3 className="text-xl font-semibold">
                  Your creative canvas
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  Your generated artwork will appear here.
                  Start by describing what you want to create
                  in the prompt box below.
                </p>

                <div className="mt-7 flex items-center gap-2 text-xs text-gray-600">
                  <Maximize2 size={14} />
                  Your imagination has no limits
                </div>
              </div>
            )}
          </div>

          {/* ERROR */}
          {error && (
            <div className="mt-4 flex w-full max-w-[1050px] items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.07] p-4 text-sm text-red-400">
              <AlertCircle size={18} className="shrink-0" />
              {error}
            </div>
          )}

          {/* PROMPT COMPOSER */}
          <div className="mt-7 w-full max-w-[850px]">
            <div className="rounded-2xl border border-white/[0.10] bg-[#0B1224] p-3 shadow-[0_15px_60px_rgba(0,0,0,0.25)] transition focus-within:border-blue-500/40">

              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    !e.shiftKey &&
                    !loading
                  ) {
                    e.preventDefault();
                    handleGenerate();
                  }
                }}
                placeholder="Describe the image you want to create..."
                maxLength={2048}
                rows={3}
                disabled={loading}
                className="w-full resize-none bg-transparent px-3 py-3 text-sm leading-6 text-white outline-none placeholder:text-gray-600 disabled:opacity-60"
              />

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] px-2 pt-3">
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Sparkles size={15} className="text-blue-400" />
                  <span>{prompt.length}/2048</span>
                  <span className="hidden sm:inline">
                    · Shift + Enter for new line
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={loading || !prompt.trim()}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-3 text-sm font-semibold transition hover:from-blue-500 hover:to-blue-400 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {loading ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Generating
                    </>
                  ) : (
                    <>
                      <ArrowUp size={18} />
                      Generate
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* PROMPT SUGGESTIONS */}
            <div className="mt-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-medium text-gray-500">
                <WandSparkles size={14} />
                Need some inspiration?
              </div>

              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    disabled={loading}
                    onClick={() => {
                      setPrompt(suggestion);
                      setError("");
                    }}
                    className="flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-left text-xs text-gray-400 transition hover:border-blue-500/30 hover:bg-blue-500/[0.07] hover:text-blue-300 disabled:opacity-50"
                  >
                    <Plus size={13} />
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            {/* FOOTER */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs text-gray-600">
              <span>Powered by Cloudflare Workers AI</span>
              <span>·</span>
              <span>FLUX.1 schnell</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

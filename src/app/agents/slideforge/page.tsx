"use client";

import { FormEvent, useState } from "react";
import {
  ArrowLeft,
  Download,
  Loader2,
  Presentation as PresentationIcon,
  RefreshCw,
  Sparkles,
} from "lucide-react";

import type { Presentation, SlideTheme } from "@/types/slideforge";
import Link from "next/link";

const themeStyles: Record<
  SlideTheme,
  {
    background: string;
    foreground: string;
    muted: string;
    accent: string;
  }
> = {
  midnight: {
    background: "#0B1220",
    foreground: "#FFFFFF",
    muted: "#A8B5CC",
    accent: "#60A5FA",
  },
  minimal: {
    background: "#FFFFFF",
    foreground: "#172033",
    muted: "#64748B",
    accent: "#2563EB",
  },
  corporate: {
    background: "#10243D",
    foreground: "#FFFFFF",
    muted: "#CBD5E1",
    accent: "#38BDF8",
  },
  creative: {
    background: "#211638",
    foreground: "#FFFFFF",
    muted: "#D8C9ED",
    accent: "#C084FC",
  },
};

export default function SlideForgePage() {
  const [topic, setTopic] = useState("");
  const [description, setDescription] = useState("");
  const [audience, setAudience] = useState("General audience");
  const [slideCount, setSlideCount] = useState(8);
  const [theme, setTheme] = useState<SlideTheme>("midnight");

  const [presentation, setPresentation] = useState<Presentation | null>(null);

  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  const selectedTheme = themeStyles[theme];

  const handleGenerate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (topic.trim().length < 3) {
      setError("Please enter a presentation topic.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setPresentation(null);

      const response = await fetch("/api/slideforge/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          description,
          audience,
          slideCount,
          theme,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Presentation generation failed.");
      }

      setPresentation(data.presentation);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!presentation) return;

    try {
      setDownloading(true);
      setError("");

      const response = await fetch("/api/slideforge/download", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          presentation,
          theme,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Download failed.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `${presentation.title
        .replace(/[^a-z0-9-_]/gi, "-")
        .replace(/-+/g, "-")
        .slice(0, 70)}.pptx`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not download the presentation.",
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#030712] p-4 text-white md:p-7">
       <Link
          href="/agents"
          className="inline-flex items-center gap-2 border border-blue-300/40 rounded-full px-4 py-1.5 text-sm text-blue-300 hover:bg-blue-300/10 transition mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Agents</span>
        </Link>
      <div className="mx-auto max-w-[1600px]">
        {/* Header */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-orange-500/15 p-3 text-orange-400">
              <PresentationIcon size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-bold">SlideForge</h1>
              <p className="text-sm text-slate-400">
                Create presentations with AI
              </p>
            </div>
          </div>

          {presentation && (
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {downloading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Download size={18} />
              )}
              {downloading ? "Preparing..." : "Download PPTX"}
            </button>
          )}
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          {/* Left: Settings */}
          <aside className="h-fit rounded-2xl border border-white/10 bg-[#0B1220] p-5">
            <div className="mb-5 flex items-center gap-2">
              <Sparkles className="text-orange-400" size={20} />
              <h2 className="text-lg font-semibold">Presentation Assistant</h2>
            </div>

            <form onSubmit={handleGenerate} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Presentation topic
                </label>

                <input
                  value={topic}
                  onChange={(event) => setTopic(event.target.value)}
                  placeholder="e.g. Artificial Intelligence"
                  maxLength={200}
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#030712] px-4 py-3 text-sm outline-none transition placeholder:text-slate-600 focus:border-orange-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Additional instructions
                </label>

                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="What should the presentation cover?"
                  rows={5}
                  maxLength={1200}
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#030712] px-4 py-3 text-sm outline-none transition placeholder:text-slate-600 focus:border-orange-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Target audience
                </label>

                <input
                  value={audience}
                  onChange={(event) => setAudience(event.target.value)}
                  placeholder="e.g. Students, professionals"
                  maxLength={120}
                  className="w-full rounded-xl border border-white/10 bg-[#030712] px-4 py-3 text-sm outline-none focus:border-orange-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Number of slides
                </label>

                <select
                  value={slideCount}
                  onChange={(event) =>
                    setSlideCount(Number(event.target.value))
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#030712] px-4 py-3 text-sm outline-none focus:border-orange-400"
                >
                  {[3, 5, 8, 10, 12, 15, 20].map((count) => (
                    <option key={count} value={count}>
                      {count} slides
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Presentation theme
                </label>

                <select
                  value={theme}
                  onChange={(event) =>
                    setTheme(event.target.value as SlideTheme)
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#030712] px-4 py-3 text-sm outline-none focus:border-orange-400"
                >
                  <option value="midnight">Midnight Dark</option>
                  <option value="minimal">Minimal White</option>
                  <option value="corporate">Corporate Blue</option>
                  <option value="creative">Creative Purple</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading || !topic.trim()}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3.5 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    Generating slides...
                  </>
                ) : (
                  <>
                    <Sparkles size={19} />
                    {presentation
                      ? "Regenerate Presentation"
                      : "Generate Presentation"}
                  </>
                )}
              </button>
            </form>

            <p className="mt-4 text-xs leading-5 text-slate-500">
              SlideForge uses AI to create slide content. Review the generated
              presentation before using it.
            </p>
          </aside>

          {/* Right: Preview */}
          <section className="min-w-0 rounded-2xl border border-white/10 bg-[#0B1220] p-4 md:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Presentation Preview</h2>
                <p className="mt-1 text-sm text-slate-400">
                  {presentation
                    ? `${presentation.slides.length} slides generated`
                    : "Your generated slides will appear here"}
                </p>
              </div>

              {presentation && (
                <button
                  onClick={handleDownload}
                  disabled={downloading}
                  className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:bg-white/5 disabled:opacity-50"
                >
                  <RefreshCw size={15} />
                  Download again
                </button>
              )}
            </div>

            {loading ? (
              <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
                <div className="mb-5 rounded-2xl bg-orange-500/10 p-5">
                  <Loader2 size={38} className="animate-spin text-orange-400" />
                </div>

                <h3 className="text-lg font-semibold">
                  Creating your presentation
                </h3>

                <p className="mt-2 max-w-sm text-sm text-slate-400">
                  AI is organizing your topic and generating your slides. This
                  may take a little while.
                </p>
              </div>
            ) : presentation ? (
              <div className="space-y-6">
                {presentation.slides.map((slide, index) => (
                  <article
                    key={`${index}-${slide.title}`}
                    className="mx-auto aspect-video w-full max-w-[850px] overflow-hidden rounded-xl border border-white/10 shadow-xl"
                    style={{
                      backgroundColor: selectedTheme.background,
                      color: selectedTheme.foreground,
                    }}
                  >
                    <div className="flex h-full flex-col p-5 sm:p-8 md:p-10">
                      <div
                        className="mb-4 h-1 w-16 rounded-full"
                        style={{
                          backgroundColor: selectedTheme.accent,
                        }}
                      />

                      {slide.layout === "title" ? (
                        <div className="flex flex-1 flex-col items-center justify-center text-center">
                          <p
                            className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] sm:text-sm"
                            style={{ color: selectedTheme.accent }}
                          >
                            SlideForge Presentation
                          </p>

                          <h3 className="max-w-2xl text-xl font-bold sm:text-3xl md:text-4xl">
                            {presentation.title}
                          </h3>

                          <p
                            className="mt-4 max-w-xl text-sm sm:text-base"
                            style={{ color: selectedTheme.muted }}
                          >
                            {slide.subtitle || presentation.subtitle}
                          </p>
                        </div>
                      ) : slide.layout === "closing" ? (
                        <div className="flex flex-1 flex-col items-center justify-center text-center">
                          <h3 className="text-xl font-bold sm:text-3xl">
                            {slide.title}
                          </h3>

                          {slide.subtitle && (
                            <p
                              className="mt-3 text-sm sm:text-base"
                              style={{ color: selectedTheme.accent }}
                            >
                              {slide.subtitle}
                            </p>
                          )}

                          <ul className="mt-5 space-y-2 text-left text-xs sm:text-base">
                            {slide.bullets.map((bullet, bulletIndex) => (
                              <li key={bulletIndex} className="flex gap-2">
                                <span style={{ color: selectedTheme.accent }}>
                                  •
                                </span>
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <>
                          <h3 className="text-lg font-bold sm:text-2xl md:text-3xl">
                            {slide.title}
                          </h3>

                          {slide.subtitle && (
                            <p
                              className="mt-2 text-xs sm:text-sm"
                              style={{ color: selectedTheme.accent }}
                            >
                              {slide.subtitle}
                            </p>
                          )}

                          <ul className="mt-5 flex-1 space-y-3 overflow-hidden sm:mt-7 sm:space-y-4">
                            {slide.bullets.map((bullet, bulletIndex) => (
                              <li
                                key={bulletIndex}
                                className="flex items-start gap-2 text-xs leading-relaxed sm:gap-3 sm:text-base"
                              >
                                <span
                                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                                  style={{
                                    backgroundColor: selectedTheme.accent,
                                  }}
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}

                      <div className="mt-3 flex items-center justify-between text-[10px] sm:text-xs">
                        <span style={{ color: selectedTheme.muted }}>
                          NeuroAgentFlow · SlideForge
                        </span>
                        <span style={{ color: selectedTheme.muted }}>
                          {index + 1} / {presentation.slides.length}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="flex min-h-[500px] flex-col items-center justify-center rounded-xl border border-dashed border-white/10 px-5 text-center">
                <div className="mb-5 rounded-2xl bg-orange-500/10 p-5 text-orange-400">
                  <PresentationIcon size={38} />
                </div>

                <h3 className="text-lg font-semibold">No presentation yet</h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">
                  Enter a topic, choose your settings, and generate your first
                  AI-powered PowerPoint presentation.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

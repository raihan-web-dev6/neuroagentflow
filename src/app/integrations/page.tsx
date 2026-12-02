"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Mail,
  CalendarDays,
  CheckCircle2,
  ArrowUpRight,
  Loader2,
  Link2,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

type ServiceStatus = {
  connected: boolean;
  email: string | null;
  status: string;
  connectedAt: string | null;
};

type InstagramStatus = {
  connected: boolean;
  username: string | null;
  displayName: string | null;
  status: string;
  connectedAt: string | null;
};

type IntegrationData = {
  gmail: ServiceStatus | null;
  calendar: ServiceStatus | null;
  instagram: InstagramStatus | null;
};

export default function IntegrationsPage() {
  const searchParams = useSearchParams();

  const [loading, setLoading] = useState<
    "gmail" | "calendar" | "instagram" | null
  >(null);

  const [fetching, setFetching] = useState(true);

  const [integrations, setIntegrations] = useState<IntegrationData>({
    gmail: null,
    calendar: null,
    instagram: null,
  });

  const googleStatus = searchParams.get("google");

  const fetchIntegrations = async () => {
    try {
      setFetching(true);

      const response = await fetch("/api/integrations", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch integrations.");
      }

      setIntegrations(data.integrations);
    } catch (error) {
      console.error("Fetch integrations error:", error);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchIntegrations();
  }, []);

  const connectGoogle = async (service: "gmail" | "calendar") => {
    try {
      setLoading(service);

      const response = await fetch("/api/integrations/google/connect", {
        method: "GET",
      });

      const data = await response.json();

      if (!response.ok || !data.success || !data.url) {
        throw new Error(data.message || "Unable to connect Google.");
      }

      window.location.href = data.url;
    } catch (error) {
      console.error("Google connection error:", error);

      alert(error instanceof Error ? error.message : "Something went wrong.");

      setLoading(null);
    }
  };

  const connectInstagram = async () => {
    try {
      setLoading("instagram");

      const response = await fetch("/api/integrations/instagram/connect");

      const data = await response.json();

      if (!response.ok || !data.success || !data.url) {
        throw new Error(data.message || "Could not connect Instagram.");
      }

      window.location.href = data.url;
    } catch (error) {
      console.error("Instagram connection error:", error);

      alert(error instanceof Error ? error.message : "Something went wrong.");

      setLoading(null);
    }
  };

  const disconnectInstagram = async () => {
    try {
      setLoading("instagram");

      const response = await fetch("/api/integrations/instagram/disconnect", {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not disconnect Instagram.");
      }

      await fetchIntegrations();
    } catch (error) {
      console.error("Instagram disconnect error:", error);

      alert(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setLoading(null);
    }
  };

  const renderStatus = (service: "gmail" | "calendar") => {
    const integration = integrations[service];

    if (fetching) {
      return (
        <div className="mb-5 flex items-center gap-2 text-xs text-slate-400">
          <Loader2 className="h-4 w-4 animate-spin" />
          Checking connection...
        </div>
      );
    }

    if (integration?.connected) {
      return (
        <div className="mb-5 rounded-xl border border-green-500/20 bg-green-500/[0.07] p-3">
          <div className="flex items-center gap-2 text-sm font-medium text-green-400">
            <CheckCircle2 className="h-4 w-4" />
            Connected
          </div>
          <p className="mt-1 break-all text-xs text-slate-400">
            {integration.email}
          </p>
        </div>
      );
    }

    return (
      <div className="mb-5 flex items-center gap-2 text-xs text-slate-500">
        <span className="h-2 w-2 rounded-full bg-slate-500" />
        Not connected
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-[#050B18] px-5 py-10 text-white md:px-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/agents"
          className="inline-flex items-center gap-2 border border-blue-300/40 rounded-full px-4 py-1.5 text-sm text-blue-300 hover:bg-blue-300/10 transition mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Agents</span>
        </Link>

        {/* Header */}
        <div className="mb-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10">
            <Link2 className="h-6 w-6 text-blue-400" />
          </div>

          <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-blue-400">
            NEUROAGENTFLOW WORKSPACE
          </p>

          <h1 className="text-3xl font-bold md:text-4xl">Integrations</h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 md:text-base">
            Connect your favorite services and let your AI agents perform tasks
            on your behalf.
          </p>
        </div>

        {/* Connection status messages */}
        {googleStatus === "connected" && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-400">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            Google account connected successfully.
          </div>
        )}

        {googleStatus === "denied" && (
          <div className="mb-6 rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-4 text-sm text-yellow-400">
            Google authorization was cancelled.
          </div>
        )}

        {(googleStatus === "error" || googleStatus === "invalid") && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            Google connection failed. Please try again.
          </div>
        )}

        {/* Info */}
        <div className="mb-8 flex items-start gap-3 rounded-xl border border-blue-500/20 bg-blue-500/[0.06] p-4">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
          <div>
            <h3 className="text-sm font-semibold text-blue-300">
              Secure account connections
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              You authorize each service through Google. Your account
              credentials are never shared with AI agents.
            </p>
          </div>
        </div>

        {/* Integration cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {/* Gmail */}
          <div className="group rounded-2xl border border-white/[0.08] bg-[#0B1426] p-6 transition hover:border-blue-500/40 hover:bg-[#0D192E]">
            <div className="mb-6 flex items-start justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10">
                <Mail className="h-7 w-7 text-red-400" />
              </div>

              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-400">
                Google
              </span>
            </div>

            <h2 className="text-xl font-semibold">Gmail</h2>

            <p className="mt-2 min-h-12 text-sm leading-6 text-slate-400">
              Let your AI agents prepare and send emails using your connected
              Gmail account.
            </p>

            <div className="my-5 space-y-2">
              <p className="text-xs text-slate-400">
                <CheckCircle2 className="mr-2 inline h-4 w-4 text-blue-400" />
                Generate and send emails
              </p>
              <p className="text-xs text-slate-400">
                <CheckCircle2 className="mr-2 inline h-4 w-4 text-blue-400" />
                Send from your own Gmail address
              </p>
            </div>

            {renderStatus("gmail")}

            <button
              onClick={() => connectGoogle("gmail")}
              // onClick={() => connectGoogle("gmail")}
              disabled={true}
              className="cursor-not-allowed flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading === "gmail" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Connecting...
                </>
              ) : integrations.gmail?.connected ? (
                <>
                  Reconnect Gmail
                  <ArrowUpRight className="h-4 w-4" />
                </>
              ) : (
                <>
                  Connect Gmail
                  <ArrowUpRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>

          {/* Calendar */}
          <div className="group rounded-2xl border border-white/[0.08] bg-[#0B1426] p-6 transition hover:border-blue-500/40 hover:bg-[#0D192E]">
            <div className="mb-6 flex items-start justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10">
                <CalendarDays className="h-7 w-7 text-blue-400" />
              </div>

              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-400">
                Google
              </span>
            </div>

            <h2 className="text-xl font-semibold">Google Calendar</h2>

            <p className="mt-2 min-h-12 text-sm leading-6 text-slate-400">
              Allow your AI agents to organize your schedule and manage calendar
              events.
            </p>

            <div className="my-5 space-y-2">
              <p className="text-xs text-slate-400">
                <CheckCircle2 className="mr-2 inline h-4 w-4 text-blue-400" />
                Create and manage events
              </p>
              <p className="text-xs text-slate-400">
                <CheckCircle2 className="mr-2 inline h-4 w-4 text-blue-400" />
                Check your calendar availability
              </p>
            </div>

            {renderStatus("calendar")}

            <button
              onClick={() => connectGoogle("calendar")}
              //disabled={loading !== null || fetching}
              disabled={true}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading === "calendar" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Connecting...
                </>
              ) : integrations.calendar?.connected ? (
                <>
                  Reconnect Calendar
                  <ArrowUpRight className="h-4 w-4" />
                </>
              ) : (
                <>
                  Connect Calendar
                  <ArrowUpRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>

          {/* Instagram */}
          <div className="group rounded-2xl border border-white/[0.08] bg-[#0B1426] p-6 transition hover:border-pink-500/40 hover:bg-[#0D192E]">
            <div className="mb-6 flex items-start justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-pink-500/20 bg-pink-500/10"></div>

              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-400">
                Meta
              </span>
            </div>

            <h2 className="text-xl font-semibold">Instagram</h2>

            <p className="mt-2 min-h-12 text-sm leading-6 text-slate-400">
              Connect your Instagram Professional account and let your AI agents
              help manage and publish content.
            </p>

            <div className="my-5 space-y-2">
              <p className="text-xs text-slate-400">
                <CheckCircle2 className="mr-2 inline h-4 w-4 text-pink-400" />
                Publish Instagram content
              </p>

              <p className="text-xs text-slate-400">
                <CheckCircle2 className="mr-2 inline h-4 w-4 text-pink-400" />
                Manage your connected account
              </p>
            </div>

            {fetching ? (
              <div className="mb-5 flex items-center gap-2 text-xs text-slate-400">
                <Loader2 className="h-4 w-4 animate-spin" />
                Checking connection...
              </div>
            ) : integrations.instagram?.connected ? (
              <div className="mb-5 rounded-xl border border-green-500/20 bg-green-500/[0.07] p-3">
                <div className="flex items-center gap-2 text-sm font-medium text-green-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Connected
                </div>

                <p className="mt-1 text-xs text-slate-400">
                  @{integrations.instagram.username || "Instagram account"}
                </p>

                {integrations.instagram.displayName && (
                  <p className="mt-1 text-xs text-slate-500">
                    {integrations.instagram.displayName}
                  </p>
                )}
              </div>
            ) : (
              <div className="mb-5 flex items-center gap-2 text-xs text-slate-500">
                <span className="h-2 w-2 rounded-full bg-slate-500" />
                Not connected
              </div>
            )}

            {integrations.instagram?.connected ? (
              <button
                onClick={disconnectInstagram}
                disabled={loading !== null || fetching}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading === "instagram" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Disconnecting...
                  </>
                ) : (
                  "Disconnect Instagram"
                )}
              </button>
            ) : (
              <button
                onClick={connectInstagram}
                //disabled={loading !== null || fetching}
                disabled={true}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-pink-600 px-4 py-3 text-sm font-semibold transition hover:bg-pink-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading === "instagram" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    Connect Instagram
                    <ArrowUpRight className="h-4 w-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-red-500">
          <p>
            <span className="font-bold text-red-700 mr-1.5">NOTE:</span>
            Integrations will not work as they are under development and will be
            available in the next update. Please check back later for more
            integrations.{" "}
            <span className="font-medium text-red-700 ml-1">
              — Note by developer Raihan
            </span>
          </p>
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          More integrations coming soon.
        </p>
      </div>
    </main>
  );
}

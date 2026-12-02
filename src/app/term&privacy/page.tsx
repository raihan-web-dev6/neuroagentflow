
import Link from "next/link";
import { ArrowLeft, ShieldCheck, FileText, Code2 } from "lucide-react";

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#020817] px-5 py-10 text-white">

      {/* Background Glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[450px] w-[650px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-indigo-600/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-12 flex items-center justify-between gap-4">
          <Link href="/agents" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 ring-1 ring-blue-400/20">
              <Code2 size={23} />
            </div>
            <div>
              <h2 className="text-lg font-semibold">
                NeuroAgent<span className="text-blue-500">Flow</span>
              </h2>
              <p className="text-xs text-gray-500">Terms & Privacy</p>
            </div>
          </Link>

          <Link
            href="/agents"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-gray-300 transition hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-white"
          >
            <ArrowLeft size={16} />
            Back
          </Link>
        </div>

        {/* Hero */}
        <div className="mb-12 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-medium text-blue-300">
            <ShieldCheck size={15} />
            Transparency & Responsible Use
          </div>

          <h1 className="text-3xl font-bold sm:text-5xl">
            Terms of Service{" "}
            <span className="text-blue-400">& Privacy</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Please read these terms to understand how NeuroAgentFlow
            is intended to be used and how your information may be handled.
          </p>

          <p className="mt-4 text-xs text-gray-600">
            Last updated: December 2, 2026
          </p>
        </div>

        {/* Introduction */}
        <div className="mb-6 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#0B1730] to-[#101A38] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white">Welcome to NeuroAgentFlow</h2>
          <p className="mt-4 text-sm leading-7 text-gray-300">
            NeuroAgentFlow is an AI-powered workspace designed to help users
            interact with AI agents, explore automation, work with documents,
            generate content, and experiment with intelligent tools.
          </p>
          <p className="mt-3 text-sm leading-7 text-gray-300">
            The platform was originally created by developer and owner
            <span className="font-semibold text-blue-400"> Raihan</span> as
            a learning and development project to explore full-stack
            development, artificial intelligence, and agentic AI systems.
          </p>
        </div>

        {/* Terms */}
        <section className="mb-6 rounded-2xl border border-white/10 bg-[#0B1730] p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <FileText className="text-blue-400" size={22} />
            <h2 className="text-xl font-bold">1. Terms of Service</h2>
          </div>

          <div className="space-y-6 text-sm leading-7 text-gray-400">
            <div>
              <h3 className="mb-2 font-semibold text-white">Acceptance of Terms</h3>
              <p>
                By accessing or using NeuroAgentFlow, you agree to use
                the platform responsibly and follow these terms. If you
                disagree, please discontinue using the platform.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">Acceptable Use</h3>
              <p>You agree not to use NeuroAgentFlow to:</p>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                <li>Engage in illegal, fraudulent, or harmful activities.</li>
                <li>Generate or distribute malicious content or malware.</li>
                <li>Violate another person's privacy or intellectual property.</li>
                <li>Attempt unauthorized access to accounts, systems, or data.</li>
                <li>Abuse APIs, integrations, or platform resources.</li>
                <li>Break applicable laws or third-party service policies.</li>
              </ul>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">AI-Generated Content</h3>
              <p>
                AI-generated responses, documents, code, images, and other
                outputs may contain mistakes or inaccurate information.
                You are responsible for reviewing and verifying outputs
                before relying on, publishing, or using them.
              </p>
              <p className="mt-2">
                Do not treat AI-generated information as professional
                legal, medical, financial, or other expert advice.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">Third-Party Services</h3>
              <p>
                NeuroAgentFlow may use external AI providers, APIs, and
                integrations. Their availability, terms, and privacy
                practices are controlled by their respective providers.
                You must follow their applicable policies when using them.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">Availability and Updates</h3>
              <p>
                Features may be changed, improved, temporarily unavailable,
                or discontinued. NeuroAgentFlow is an evolving project and
                new features, tools, and improvements may be introduced
                over time.
              </p>
              <p className="mt-2">
                We do not guarantee uninterrupted availability or that
                every feature will always work without errors.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">User Responsibility</h3>
              <p>
                You are responsible for the information, prompts, files,
                and instructions you submit, as well as the actions you
                take using AI-generated outputs and connected integrations.
              </p>
            </div>
          </div>
        </section>

        {/* Privacy */}
        <section className="mb-6 rounded-2xl border border-white/10 bg-[#0B1730] p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <ShieldCheck className="text-blue-400" size={22} />
            <h2 className="text-xl font-bold">2. Privacy Policy</h2>
          </div>

          <div className="space-y-6 text-sm leading-7 text-gray-400">
            <div>
              <h3 className="mb-2 font-semibold text-white">Information We May Process</h3>
              <p>
                Depending on the features you use, the platform may process:
              </p>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                <li>Account information such as your name, email, and profile image.</li>
                <li>Messages, prompts, and conversations submitted to AI agents.</li>
                <li>Documents and files you choose to upload.</li>
                <li>Agent configurations and workspace information.</li>
                <li>Information required to operate connected integrations.</li>
              </ul>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">How Information Is Used</h3>
              <p>
                Information may be processed to authenticate users, provide
                AI functionality, retrieve uploaded documents, operate
                integrations, maintain the platform, and troubleshoot
                technical problems.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">Authentication</h3>
              <p>
                NeuroAgentFlow may use authentication providers such as
                Google to allow users to sign in. Information received
                through authentication is used to support account access
                and related functionality.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">Uploaded Files and AI Providers</h3>
              <p>
                Files and prompts may be sent to external AI or storage
                providers when required to deliver features such as
                document analysis, retrieval, and content generation.
                Please avoid uploading passwords, confidential documents,
                or sensitive personal information unless you understand
                and accept the relevant provider's data practices.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">Connected Accounts</h3>
              <p>
                If you connect third-party accounts, such as email or
                calendar services, the platform may process the permissions
                and information needed to provide the requested integration.
                Only connect accounts you are authorized to use.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">Data Security and Retention</h3>
              <p>
                Reasonable technical measures should be used to protect
                stored information. However, no online service can guarantee
                absolute security. Information may be retained for as long
                as needed to operate the service, meet applicable obligations,
                or resolve issues.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">Your Privacy Choices</h3>
              <p>
                You should avoid sharing information you do not want
                processed by the platform or its service providers.
                For questions about account information, data handling,
                or deletion requests, contact the platform owner.
              </p>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="mb-6 rounded-2xl border border-amber-400/15 bg-amber-400/[0.04] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white">3. Important Disclaimer</h2>
          <p className="mt-4 text-sm leading-7 text-gray-400">
            NeuroAgentFlow is provided on an evolving, development basis.
            To the extent permitted by applicable law, the platform is
            provided without guarantees that it will be error-free,
            uninterrupted, or suitable for every purpose. You use AI
            outputs and platform features at your own discretion.
          </p>
        </section>

        {/* About Developer */}
        <section className="mb-6 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#0B1730] to-[#111A3A] p-6 text-center sm:p-8">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
            <Code2 size={28} />
          </div>

          <h2 className="text-xl font-bold">Built with a Passion for Learning</h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400">
            NeuroAgentFlow started as a personal learning project created
            by <span className="font-semibold text-blue-400">Raihan</span>.
            Its purpose is to explore modern web development, AI agents,
            automation, and emerging technologies while building something
            useful and continuously improving it.
          </p>

          <p className="mt-4 text-sm text-gray-400">
            The journey doesn't stop here. New features, improvements,
            and experiments may be added as development continues.
          </p>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 pt-8 text-center">
          <p className="text-sm font-semibold text-gray-300">
            NeuroAgent<span className="text-blue-500">Flow</span>
          </p>
          <p className="mt-2 text-xs text-gray-600">
            Build Agents. Automate Everything.
          </p>
          <p className="mt-4 text-xs text-gray-600">
            Created by Raihan · © 2026 NeuroAgentFlow
          </p>
        </footer>

      </div>
    </main>
  );
}


import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "NeuroAgentFlow | Build Agents. Automate Everything.",
    template: "%s | NeuroAgentFlow",
  },

  description:
    "Build intelligent AI agents, automate workflows, chat with AI, generate documents and images, and work with your knowledge base — all in one AI automation workspace.",

  applicationName: "NeuroAgentFlow",

  keywords: [
    "NeuroAgentFlow",
    "AI agents",
    "AI automation",
    "AI workspace",
    "AI agent platform",
    "AI workflow automation",
    "RAG knowledge base",
    "AI coding assistant",
    "AI document generation",
    "AI image generation",
  ],

  authors: [{ name: "Raihan" }],
  creator: "Raihan",
  publisher: "NeuroAgentFlow",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "NeuroAgentFlow",
    title: "NeuroAgentFlow | Build Agents. Automate Everything.",
    description:
      "Your intelligent AI automation workspace. Build AI agents, automate tasks, and bring your workflows together.",
  },

  twitter: {
    card: "summary_large_image",
    title: "NeuroAgentFlow | Build Agents. Automate Everything.",
    description:
      "Build intelligent AI agents and automate your workflows with NeuroAgentFlow.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

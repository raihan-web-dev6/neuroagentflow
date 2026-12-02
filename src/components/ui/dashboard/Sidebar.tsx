
"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Bot,
  Home,
  LogOut,
  LayoutTemplate,
  Sparkles,
  Workflow,
  X,
  Crown,
  ArrowRight,
  ChartArea,
  ChartAreaIcon,
  MessageCircle,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const navigationLinks = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },
  {
    name: "Agents",
    href: "/agents",
    icon: Bot,
  },
  {
    name: "Workflows",
    href: "/workflows",
    icon: Workflow,
  },
  {
    name: "Templates",
    href: "/templates",
    icon: LayoutTemplate,
  },
  {
    name: "Chat",
    href: "/chat",
    icon: MessageCircle,
  },
];

function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard" || pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 flex-col border-r border-blue-500/15 bg-[#020D1F] p-4 text-white shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo & Close Button */}
        <div className="mb-10 flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 text-xl font-bold tracking-tight text-white"
          >
            <Sparkles className="h-6 w-6 text-blue-400" />
            <span>
              NeuroAgent<span className="text-blue-400">Flow</span>
            </span>
          </Link>

          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-1 flex-col justify-between overflow-y-auto">

          {/* Navigation Links */}
          <div className="space-y-2">
            {navigationLinks.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-center gap-3 rounded-xl border p-3 transition-all duration-200 ${
                    active
                      ? "border-blue-500/40 bg-gradient-to-r from-blue-600/30 to-blue-500/10 text-white shadow-[0_0_20px_rgba(37,99,235,0.12)]"
                      : "border-transparent text-gray-400 hover:border-white/10 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 shrink-0 transition-colors ${
                      active
                        ? "text-blue-400"
                        : "text-gray-400 group-hover:text-blue-400"
                    }`}
                  />

                  <span className="text-sm font-medium">
                    {item.name}
                  </span>

                  {active && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_10px_#3B82F6]" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Bottom Section */}
          <div className="mt-8 space-y-5">

            {/* Logout */}
            <button
              className="flex w-full items-center gap-3 rounded-xl border border-transparent p-3 text-red-400 transition hover:border-red-500/20 hover:bg-red-500/10"
            >
              <LogOut className="h-5 w-5 shrink-0" />
              <span className="text-sm font-medium">Logout</span>
            </button>

            {/* Upgrade Card */}
            <div className="w-full rounded-2xl border border-blue-500/15 bg-gradient-to-br from-[#071a38] to-[#040E22] p-4 shadow-xl">

              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-600/10 ring-1 ring-amber-500/30">
                <Crown className="h-6 w-6 fill-amber-400 text-amber-400" />
              </div>

              <h3 className="text-base font-bold tracking-wide text-white">
                Upgrade to Pro
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                Unlock advanced features and more AI power.
              </p>

              <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:from-blue-500 hover:to-blue-400 active:scale-[0.98]">
                Upgrade Now
                <ArrowRight className="h-4 w-4" />
              </button>

            </div>
          </div>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;

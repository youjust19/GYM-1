"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { NAV_ITEMS, ROLE_LABEL } from "@/lib/portal/nav";
import type { AppRole } from "@/lib/supabase/types";
import { cn } from "@/lib/utils";

export default function PortalShell({
  role,
  fullName,
  email,
  children,
}: {
  role: AppRole;
  fullName: string | null;
  email: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = NAV_ITEMS[role];

  return (
    <div className="min-h-screen w-full bg-matte-black flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-72 border-r border-white/10 bg-charcoal/60 backdrop-blur-xl flex flex-col transition-transform duration-300 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-6 py-6 border-b border-white/10">
          <Link href="/" className="font-display text-lg tracking-[0.3em] text-white">
            AXX<span className="text-neon">O</span>RA
          </Link>
          <button
            className="lg:hidden text-white/60"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <span className="mx-6 mt-4 font-mono text-[10px] uppercase tracking-widest text-neon">
          {ROLE_LABEL[role]} Portal
        </span>

        <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                  active
                    ? "bg-neon/10 text-neon border border-neon/30"
                    : "text-white/60 hover:text-white hover:bg-white/5 border border-transparent"
                )}
              >
                <Icon size={17} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-9 h-9 rounded-full bg-neon/15 border border-neon/30 flex items-center justify-center text-neon font-display text-sm">
              {(fullName ?? email).charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm text-white truncate">{fullName ?? "Member"}</p>
              <p className="text-xs text-white/40 truncate">{email}</p>
            </div>
          </div>
          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="mt-2 w-full flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-white/50 hover:text-red-400 hover:bg-red-400/5 transition-colors"
            >
              <LogOut size={16} />
              Sign out
            </button>
          </form>
        </div>
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 lg:pl-72">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-matte-black/80 backdrop-blur-xl px-6 py-4 lg:hidden">
          <button className="text-white/70" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>
          <span className="font-display text-sm tracking-widest text-white">AXXORA</span>
          <span className="w-6" />
        </header>

        <main className="p-6 md:p-10">{children}</main>
      </div>
    </div>
  );
}

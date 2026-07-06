"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "Science", href: "#science" },
  { label: "Membership", href: "#membership" },
  { label: "Club Tour", href: "#tour" },
  { label: "Franchise", href: "#franchise" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 transition-all duration-500 ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <a href="#" className="font-display text-xl tracking-[0.3em] text-white">
        AXX<span className="text-neon">O</span>RA
      </a>

      <nav className="hidden md:flex items-center gap-10">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-xs font-mono uppercase tracking-widest text-white/60 hover:text-neon transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <Link
          href="/login"
          className="hidden sm:block text-xs font-mono uppercase tracking-widest text-white/60 hover:text-neon transition-colors"
        >
          Member Login
        </Link>
        <Link href="/signup">
          <Button variant="outline" className="!px-5 !py-2.5 text-xs">
            Join
          </Button>
        </Link>
      </div>
    </motion.header>
  );
}

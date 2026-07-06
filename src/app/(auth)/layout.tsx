import Link from "next/link";
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full bg-matte-black flex items-center justify-center px-6 py-16 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.06),transparent_60%)]" />
      <div className="absolute inset-0 noise-overlay pointer-events-none opacity-30" />

      <div className="relative z-10 w-full max-w-md flex flex-col items-center">
        <Link
          href="/"
          className="font-display text-2xl tracking-[0.3em] text-white mb-10"
        >
          AXX<span className="text-neon">O</span>RA
        </Link>
        {children}
      </div>
    </div>
  );
}

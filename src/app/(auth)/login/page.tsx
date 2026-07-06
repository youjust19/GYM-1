import Link from "next/link";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import LoginForm from "@/components/auth/LoginForm";
import GoogleButton from "@/components/auth/GoogleButton";

export const metadata = { title: "Sign In — AXXORA" };

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome Back"
      subtitle="Sign in to your AXXORA member portal"
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-neon hover:underline">
            Create one
          </Link>
        </>
      }
    >
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
      <div className="flex items-center gap-3 my-6">
        <span className="h-px flex-1 bg-white/10" />
        <span className="text-[10px] uppercase tracking-widest text-white/30">or</span>
        <span className="h-px flex-1 bg-white/10" />
      </div>
      <GoogleButton />
    </AuthCard>
  );
}

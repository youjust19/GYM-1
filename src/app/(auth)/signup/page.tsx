import Link from "next/link";
import { AuthCard } from "@/components/auth/AuthCard";
import SignupForm from "@/components/auth/SignupForm";
import GoogleButton from "@/components/auth/GoogleButton";

export const metadata = { title: "Create Account — AXXORA" };

export default function SignupPage() {
  return (
    <AuthCard
      title="Join AXXORA"
      subtitle="Create your longevity club account"
      footer={
        <>
          Already a member?{" "}
          <Link href="/login" className="text-neon hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <SignupForm />
      <div className="flex items-center gap-3 my-6">
        <span className="h-px flex-1 bg-white/10" />
        <span className="text-[10px] uppercase tracking-widest text-white/30">or</span>
        <span className="h-px flex-1 bg-white/10" />
      </div>
      <GoogleButton />
    </AuthCard>
  );
}

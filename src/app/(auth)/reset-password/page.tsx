import { AuthCard } from "@/components/auth/AuthCard";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

export const metadata = { title: "Set New Password — AXXORA" };

export default function ResetPasswordPage() {
  return (
    <AuthCard title="Set New Password" subtitle="Choose a new password for your account">
      <ResetPasswordForm />
    </AuthCard>
  );
}

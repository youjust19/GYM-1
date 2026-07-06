import type { AppRole } from "@/lib/supabase/types";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  ClipboardCheck,
  CalendarClock,
  Wallet,
  Banknote,
  Receipt,
  Newspaper,
  LayoutTemplate,
  BarChart3,
  UserCircle,
  Dumbbell,
  LineChart,
  CreditCard,
  Waves,
  Bell,
  Wallet2,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  description: string;
}

export const ROLE_LABEL: Record<AppRole, string> = {
  admin: "Admin",
  manager: "Manager",
  trainer: "Trainer",
  front_desk: "Front Desk",
  member: "Member",
};

const memberNavItems: NavItem[] = [
  { label: "Dashboard", href: "/portal/member", icon: LayoutDashboard, description: "Today's workout, streak, and membership status." },
  { label: "Profile", href: "/portal/member/profile", icon: UserCircle, description: "Health details, goals, and emergency contact." },
  { label: "Daily Workout", href: "/portal/member/workout", icon: Dumbbell, description: "Assigned exercises, videos, and trainer notes." },
  { label: "Attendance", href: "/portal/member/attendance", icon: ClipboardCheck, description: "QR check-in/out and consistency." },
  { label: "Progress Tracker", href: "/portal/member/progress", icon: LineChart, description: "Weight, body fat, BMI, and personal bests." },
  { label: "Membership", href: "/portal/member/membership", icon: CreditCard, description: "Plan, invoices, renewal, and upgrades." },
  { label: "Blog", href: "/portal/member/blog", icon: Newspaper, description: "Write and submit posts for approval." },
  { label: "Recovery Bookings", href: "/portal/member/recovery", icon: Waves, description: "Cryotherapy, HBOT, red light, and massage." },
  { label: "Notifications", href: "/portal/member/notifications", icon: Bell, description: "Reminders, messages, and announcements." },
];

export const NAV_ITEMS: Record<AppRole, NavItem[]> = {

  admin: [
    { label: "Dashboard", href: "/portal/admin", icon: LayoutDashboard, description: "Live business metrics and KPIs." },
    { label: "Members", href: "/portal/admin/members", icon: Users, description: "Add, edit, suspend, renew, and manage member profiles." },
    { label: "Training Calendar", href: "/portal/admin/calendar", icon: CalendarDays, description: "Global, trainer, and class schedules with drag & drop." },
    { label: "Attendance", href: "/portal/admin/attendance", icon: ClipboardCheck, description: "QR/biometric check-in for members and staff." },
    { label: "Leave Management", href: "/portal/admin/leave", icon: CalendarClock, description: "Approve or reject staff leave requests." },
    { label: "Payments", href: "/portal/admin/payments", icon: Wallet, description: "Membership, PT, and retail payments with invoicing." },
    { label: "Payroll", href: "/portal/admin/payroll", icon: Banknote, description: "Salaries, incentives, deductions, and payslips." },
    { label: "Expenses", href: "/portal/admin/expenses", icon: Receipt, description: "Categorized expenses, P&L, and cash flow." },
    { label: "Blog Management", href: "/portal/admin/blog", icon: Newspaper, description: "Approve, edit, and publish member/trainer blog posts." },
    { label: "Website CMS", href: "/portal/admin/cms", icon: LayoutTemplate, description: "Edit every public page without code." },
    { label: "Reports", href: "/portal/admin/reports", icon: BarChart3, description: "Export business reports as PDF, Excel, or CSV." },
  ],
  trainer: [
    { label: "Dashboard", href: "/portal/trainer", icon: LayoutDashboard, description: "Today's classes, sessions, and assigned members." },
    { label: "Profile", href: "/portal/trainer/profile", icon: UserCircle, description: "Certifications, specializations, and availability." },
    { label: "Schedule", href: "/portal/trainer/schedule", icon: CalendarDays, description: "Upcoming and completed sessions." },
    { label: "Attendance", href: "/portal/trainer/attendance", icon: ClipboardCheck, description: "Check-in, check-out, and working hours." },
    { label: "Leave", href: "/portal/trainer/leave", icon: CalendarClock, description: "Submit and track leave requests." },
    { label: "Members", href: "/portal/trainer/members", icon: Dumbbell, description: "Assigned members, workouts, and progress notes." },
    { label: "Blog", href: "/portal/trainer/blog", icon: Newspaper, description: "Draft posts for admin approval." },
    { label: "Pay", href: "/portal/trainer/pay", icon: Wallet2, description: "Salary, incentives, and payslips." },
  ],
  member: memberNavItems,
  // Manager and Front Desk don't have dedicated portals yet — reuse the
  // member nav until those phases are built (see supabase/ARCHITECTURE.md).
  manager: memberNavItems,
  front_desk: memberNavItems,
};

/** Looks up nav metadata for a dynamic `/portal/{role}/{section}` route. */
export function findNavItem(role: AppRole, href: string): NavItem | undefined {
  return NAV_ITEMS[role].find((item) => item.href === href);
}


import {
  Users,
  UserCheck,
  UserPlus,
  ClipboardCheck,
  Dumbbell,
  CalendarClock,
  Wallet,
  AlertCircle,
  Briefcase,
  CalendarX,
  BellRing,
} from "lucide-react";
import KpiCard from "@/components/portal/KpiCard";
import Sparkline from "@/components/portal/Sparkline";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireRole } from "@/lib/auth/session";

// TODO(Phase 2): replace with live Supabase queries against `members`,
// `payments`, `attendance`, and `trainers` tables once those land.
const MOCK = {
  totalMembers: 1284,
  activeMembers: 1102,
  newRegistrations: 37,
  attendanceToday: 214,
  trainersAvailable: 9,
  ptSessionsToday: 42,
  monthlyRevenue: "₹18.6L",
  pendingPayments: "₹2.1L",
  staffPresent: "24 / 27",
  leaveRequests: 3,
  expiryAlerts: 12,
  revenueTrend: [12, 14, 13, 16, 18, 17, 19, 20, 18.6],
  growthTrend: [900, 950, 1010, 1060, 1120, 1180, 1240, 1284],
  activityFeed: [
    { text: "New member Priya S. registered — Elite plan", time: "12 min ago" },
    { text: "Trainer Arjun completed 5 PT sessions", time: "40 min ago" },
    { text: "Payment received — ₹85,000 (Founding Member)", time: "1 hr ago" },
    { text: "Leave request submitted by Reception — Meera", time: "2 hr ago" },
    { text: "Membership expiring in 3 days — 8 members", time: "3 hr ago" },
  ],
  trainerPerformance: [
    { name: "Arjun Rao", sessions: 128, rating: 4.9 },
    { name: "Kavya Nair", sessions: 112, rating: 4.8 },
    { name: "Rohit Sharma", sessions: 97, rating: 4.7 },
  ],
};

export default async function AdminDashboardPage() {
  await requireRole(["admin"]);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-neon">
          Admin Portal
        </span>
        <h1 className="font-display text-3xl md:text-4xl uppercase tracking-tight text-white mt-2">
          Business Dashboard
        </h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        <KpiCard label="Total Members" value={MOCK.totalMembers.toLocaleString()} icon={Users} />
        <KpiCard label="Active Members" value={MOCK.activeMembers.toLocaleString()} icon={UserCheck} accent />
        <KpiCard label="New Registrations" value={`+${MOCK.newRegistrations}`} icon={UserPlus} trend="This month" />
        <KpiCard label="Attendance Today" value={MOCK.attendanceToday.toString()} icon={ClipboardCheck} />
        <KpiCard label="Trainers Available" value={MOCK.trainersAvailable.toString()} icon={Dumbbell} />
        <KpiCard label="PT Sessions Today" value={MOCK.ptSessionsToday.toString()} icon={CalendarClock} />
        <KpiCard label="Monthly Revenue" value={MOCK.monthlyRevenue} icon={Wallet} accent />
        <KpiCard label="Pending Payments" value={MOCK.pendingPayments} icon={AlertCircle} />
        <KpiCard label="Staff Present" value={MOCK.staffPresent} icon={Briefcase} />
        <KpiCard label="Leave Requests" value={MOCK.leaveRequests.toString()} icon={CalendarX} />
        <KpiCard label="Membership Expiry Alerts" value={MOCK.expiryAlerts.toString()} icon={BellRing} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend (₹L)</CardTitle>
          </CardHeader>
          <CardContent className="h-32">
            <Sparkline data={MOCK.revenueTrend} className="w-full h-full" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Member Growth</CardTitle>
          </CardHeader>
          <CardContent className="h-32">
            <Sparkline data={MOCK.growthTrend} className="w-full h-full" />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Trainer Performance</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {MOCK.trainerPerformance.map((t) => (
              <div key={t.name} className="flex items-center justify-between text-sm">
                <span className="text-white/80">{t.name}</span>
                <span className="text-white/40">{t.sessions} sessions</span>
                <span className="text-neon">{t.rating}★</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Daily Activity Feed</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {MOCK.activityFeed.map((a, i) => (
              <div key={i} className="flex items-start justify-between gap-4 text-sm">
                <span className="text-white/80">{a.text}</span>
                <span className="text-white/30 whitespace-nowrap text-xs">{a.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

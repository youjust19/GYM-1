import { CalendarDays, Dumbbell, Users, Clock } from "lucide-react";
import KpiCard from "@/components/portal/KpiCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireRole } from "@/lib/auth/session";

// TODO(Phase 3): replace with live Supabase queries scoped to the signed-in
// trainer's `id` once `classes`, `sessions`, and `assigned_members` exist.
const MOCK = {
  todaysClasses: 4,
  ptSessions: 6,
  assignedMembers: 32,
  upcoming: [
    { time: "07:00", title: "HIIT Arena — Group Class" },
    { time: "09:30", title: "PT Session — Rohan Mehta" },
    { time: "11:00", title: "Functional Zone — Group Class" },
    { time: "16:00", title: "PT Session — Divya Kapoor" },
  ],
  completedToday: 2,
};

export default async function TrainerDashboardPage() {
  await requireRole(["trainer", "admin"]);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-neon">
          Trainer Portal
        </span>
        <h1 className="font-display text-3xl md:text-4xl uppercase tracking-tight text-white mt-2">
          Today&apos;s Overview
        </h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label="Today's Classes" value={MOCK.todaysClasses.toString()} icon={CalendarDays} accent />
        <KpiCard label="PT Sessions" value={MOCK.ptSessions.toString()} icon={Dumbbell} />
        <KpiCard label="Assigned Members" value={MOCK.assignedMembers.toString()} icon={Users} />
        <KpiCard label="Completed Today" value={MOCK.completedToday.toString()} icon={Clock} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Sessions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {MOCK.upcoming.map((s) => (
            <div key={s.time} className="flex items-center gap-4 text-sm">
              <span className="font-mono text-neon w-14">{s.time}</span>
              <span className="text-white/80">{s.title}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

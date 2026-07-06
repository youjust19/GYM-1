import { Flame, HeartPulse, Dumbbell, CalendarClock, Waves, CreditCard } from "lucide-react";
import KpiCard from "@/components/portal/KpiCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { requireRole } from "@/lib/auth/session";

// TODO(Phase 2): replace with live Supabase queries scoped to the signed-in
// member's `id` once `workouts`, `attendance`, and `memberships` exist.
const MOCK = {
  bodyScore: 82,
  caloriesBurned: 486,
  streak: 14,
  membershipStatus: "Elite — Active",
  upcomingSession: "Today, 6:00 PM — PT with Arjun Rao",
  recoverySession: "Fri, 5:00 PM — Cryotherapy",
  paymentReminder: "Renewal due in 9 days",
  todaysWorkout: {
    trainer: "Arjun Rao",
    exercises: [
      { name: "Back Squat", sets: "4 × 6", rest: "90s" },
      { name: "Romanian Deadlift", sets: "3 × 10", rest: "75s" },
      { name: "Weighted Pull-up", sets: "4 × 8", rest: "90s" },
      { name: "Farmer's Carry", sets: "3 × 40m", rest: "60s" },
    ],
  },
};

export default async function MemberDashboardPage() {
  await requireRole(["member", "admin"]);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-neon">
          Member Portal
        </span>
        <h1 className="font-display text-3xl md:text-4xl uppercase tracking-tight text-white mt-2">
          Welcome Back
        </h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <KpiCard label="Body Score" value={`${MOCK.bodyScore}/100`} icon={HeartPulse} accent />
        <KpiCard label="Calories Burned" value={MOCK.caloriesBurned.toString()} icon={Flame} />
        <KpiCard label="Workout Streak" value={`${MOCK.streak} days`} icon={Dumbbell} />
        <KpiCard label="Membership" value={MOCK.membershipStatus} icon={CreditCard} />
        <KpiCard label="Upcoming Session" value={MOCK.upcomingSession} icon={CalendarClock} />
        <KpiCard label="Recovery Session" value={MOCK.recoverySession} icon={Waves} />
      </div>

      <Card className="border-neon/20">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Payment Reminder</CardTitle>
          <Button variant="outline" className="!px-4 !py-2 text-xs">
            Renew Now
          </Button>
        </CardHeader>
        <CardContent className="!pt-0">
          <p className="text-sm text-white/70">{MOCK.paymentReminder}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Today&apos;s Workout — with {MOCK.todaysWorkout.trainer}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {MOCK.todaysWorkout.exercises.map((ex) => (
            <div
              key={ex.name}
              className="flex items-center justify-between text-sm border-b border-white/5 pb-3 last:border-0 last:pb-0"
            >
              <span className="text-white/80">{ex.name}</span>
              <span className="text-white/40">{ex.sets}</span>
              <span className="text-white/30 text-xs">Rest {ex.rest}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

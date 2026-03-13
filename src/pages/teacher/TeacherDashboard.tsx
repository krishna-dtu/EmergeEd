import StatCard from "@/components/StatCard";
import { BookOpen, Video, ClipboardCheck, Users } from "lucide-react";

const TeacherDashboard = () => (
  <div className="space-y-6">
    <div>
      <h2 className="font-display text-2xl font-bold">Welcome, Dr. Rajesh! 👋</h2>
      <p className="text-muted-foreground">Here's your teaching overview.</p>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Courses Teaching" value={3} icon={BookOpen} color="primary" />
      <StatCard title="Lectures Uploaded" value={48} icon={Video} color="accent" />
      <StatCard title="Assignments Created" value={12} icon={ClipboardCheck} color="warning" />
      <StatCard title="Total Students" value={3200} icon={Users} color="success" />
    </div>
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <h3 className="font-display text-lg font-semibold mb-4">Recent Submissions</h3>
        {[
          { student: "Arjun M.", assignment: "Newton's Laws Problem Set", time: "2h ago" },
          { student: "Sneha R.", assignment: "Rotational Motion Quiz", time: "5h ago" },
          { student: "Karan S.", assignment: "Wave Optics Practice", time: "1d ago" },
        ].map((s, i) => (
          <div key={i} className="flex items-center justify-between border-b border-border py-3 last:border-0">
            <div>
              <p className="text-sm font-medium">{s.student}</p>
              <p className="text-xs text-muted-foreground">{s.assignment}</p>
            </div>
            <span className="text-xs text-muted-foreground">{s.time}</span>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <h3 className="font-display text-lg font-semibold mb-4">Course Performance</h3>
        {[
          { course: "Physics Mastery – Class 12", students: 1240, avg: "82%" },
          { course: "Physics Fundamentals – Class 9", students: 890, avg: "78%" },
        ].map((c, i) => (
          <div key={i} className="border-b border-border py-3 last:border-0">
            <p className="text-sm font-medium">{c.course}</p>
            <div className="mt-1 flex gap-4 text-xs text-muted-foreground">
              <span>{c.students} students</span>
              <span>Avg Score: {c.avg}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default TeacherDashboard;

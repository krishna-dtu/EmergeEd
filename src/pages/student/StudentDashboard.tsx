import StatCard from "@/components/StatCard";
import { BookOpen, ClipboardCheck, Bell, TrendingUp } from "lucide-react";
import { courses, announcements, assignments } from "@/data/mockData";
import { Link } from "react-router-dom";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const StudentDashboard = () => (
  <div className="space-y-6">
    <div>
      <h2 className="font-display text-2xl font-bold">Welcome back, Student! 👋</h2>
      <p className="text-muted-foreground">Here's your learning progress overview.</p>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Courses Enrolled" value={3} icon={BookOpen} color="primary" />
      <StatCard title="Assignments Pending" value={1} icon={ClipboardCheck} color="warning" />
      <StatCard title="Announcements" value={announcements.length} icon={Bell} color="info" />
      <StatCard title="Avg. Score" value="87%" icon={TrendingUp} color="success" />
    </div>

    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg font-semibold">My Courses</h3>
          <Button variant="ghost" size="sm" asChild><Link to="/dashboard/courses">View All</Link></Button>
        </div>
        <div className="space-y-4">
          {courses.slice(0, 3).map((c) => (
            <div key={c.id} className="flex items-center gap-4 rounded-lg border border-border p-3">
              <img src={c.thumbnail} alt={c.title} className="h-12 w-16 rounded-md object-cover" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{c.title}</p>
                <Progress className="mt-2 h-1.5" value={Math.floor(Math.random() * 60 + 20)} />
              </div>
              <Button size="sm" variant="outline" asChild>
                <Link to={`/dashboard/lecture/${c.id}`}>Continue</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg font-semibold">Recent Announcements</h3>
          <Button variant="ghost" size="sm" asChild><Link to="/dashboard/announcements">View All</Link></Button>
        </div>
        <div className="space-y-3">
          {announcements.map((a) => (
            <div key={a.id} className="rounded-lg border border-border p-3">
              <p className="text-sm font-medium">{a.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{a.message}</p>
              <p className="mt-2 text-xs text-muted-foreground">{a.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="rounded-xl border border-border bg-card p-6 shadow-card">
      <h3 className="font-display text-lg font-semibold mb-4">Pending Assignments</h3>
      <div className="space-y-3">
        {assignments.filter(a => a.status === "pending").map((a) => (
          <div key={a.id} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div>
              <p className="text-sm font-medium">{a.title}</p>
              <p className="text-xs text-muted-foreground">{a.course} · Due: {a.dueDate}</p>
            </div>
            <Button size="sm">Submit</Button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default StudentDashboard;

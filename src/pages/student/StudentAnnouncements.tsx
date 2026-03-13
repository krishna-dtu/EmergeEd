import { announcements } from "@/data/mockData";
import { Bell } from "lucide-react";

const StudentAnnouncements = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-bold">Announcements</h2>
    <div className="space-y-4">
      {announcements.map((a) => (
        <div key={a.id} className="rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-info/10 text-info">
              <Bell className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display font-semibold">{a.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{a.message}</p>
              <div className="mt-2 flex gap-3 text-xs text-muted-foreground">
                <span>{a.date}</span>
                <span>·</span>
                <span>{a.course}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default StudentAnnouncements;

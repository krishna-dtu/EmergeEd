import { MessageSquare } from "lucide-react";

const messages = [
  { id: "1", from: "Dr. Rajesh Kumar", message: "Great progress on your physics assignment!", time: "2 hours ago", avatar: "RK" },
  { id: "2", from: "Prof. Anita Sharma", message: "Don't forget the chemistry test this Friday.", time: "1 day ago", avatar: "AS" },
  { id: "3", from: "Admin", message: "Welcome to EmergeEd! Feel free to reach out if you need help.", time: "3 days ago", avatar: "A" },
];

const StudentMessages = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-bold">Messages</h2>
    <div className="space-y-3">
      {messages.map((m) => (
        <div key={m.id} className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 shadow-card">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">{m.avatar}</div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">{m.from}</p>
              <span className="text-xs text-muted-foreground">{m.time}</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{m.message}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default StudentMessages;

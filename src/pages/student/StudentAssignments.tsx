import { assignments } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const statusColors = {
  pending: "bg-warning/10 text-warning border-warning/20",
  submitted: "bg-info/10 text-info border-info/20",
  graded: "bg-success/10 text-success border-success/20",
};

const StudentAssignments = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-bold">Assignments</h2>
    <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Course</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Due Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Score</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((a) => (
              <tr key={a.id} className="border-b border-border last:border-0">
                <td className="px-6 py-4 text-sm font-medium">{a.title}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{a.course}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{a.dueDate}</td>
                <td className="px-6 py-4"><Badge variant="outline" className={statusColors[a.status]}>{a.status}</Badge></td>
                <td className="px-6 py-4 text-sm">{a.score ? `${a.score}/${a.maxMarks}` : "—"}</td>
                <td className="px-6 py-4">
                  {a.status === "pending" ? <Button size="sm">Submit</Button> : <Button size="sm" variant="ghost">View</Button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default StudentAssignments;

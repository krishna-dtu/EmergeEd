import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { assignments } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";

const TeacherAssignments = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="font-display text-2xl font-bold">Assignments</h2>
      <Button>Create Assignment</Button>
    </div>

    <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Course</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Due Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Submissions</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((a) => (
              <tr key={a.id} className="border-b border-border last:border-0">
                <td className="px-6 py-4 text-sm font-medium">{a.title}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{a.course}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{a.dueDate}</td>
                <td className="px-6 py-4"><Badge variant="outline">24/35</Badge></td>
                <td className="px-6 py-4 flex gap-2">
                  <Button size="sm" variant="outline">View</Button>
                  <Button size="sm" variant="ghost">Grade</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default TeacherAssignments;

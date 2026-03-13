import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const students = [
  { name: "Arjun Mehta", email: "arjun@example.com", course: "Physics Mastery – Class 12", assignments: "10/12", avgScore: "85%" },
  { name: "Sneha Reddy", email: "sneha@example.com", course: "Physics Mastery – Class 12", assignments: "12/12", avgScore: "92%" },
  { name: "Karan Singh", email: "karan@example.com", course: "Physics Fundamentals – Class 9", assignments: "8/10", avgScore: "78%" },
  { name: "Priya Gupta", email: "priya@example.com", course: "Physics Mastery – Class 12", assignments: "11/12", avgScore: "88%" },
];

const TeacherStudents = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-bold">Students</h2>
    <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Student</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Course</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Assignments</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Avg Score</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, i) => (
              <tr key={i} className="border-b border-border last:border-0">
                <td className="px-6 py-4"><p className="text-sm font-medium">{s.name}</p><p className="text-xs text-muted-foreground">{s.email}</p></td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{s.course}</td>
                <td className="px-6 py-4 text-sm">{s.assignments}</td>
                <td className="px-6 py-4"><Badge variant="outline" className="bg-success/10 text-success border-success/20">{s.avgScore}</Badge></td>
                <td className="px-6 py-4"><Button size="sm" variant="ghost">View Profile</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default TeacherStudents;

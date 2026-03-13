import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getStudents } from "@/services/studentService";

const AdminStudents = () => {
  const { data: students, isLoading, error } = useQuery({
    queryKey: ['students'],
    queryFn: getStudents,
  });

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-bold">Student Management</h2>
      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-muted-foreground">Loading students...</span>
          </div>
        ) : error ? (
          <div className="py-12 text-center">
            <p className="text-destructive">Failed to load students</p>
          </div>
        ) : !students || students.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground">
            No students found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Courses</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Joined</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s: any) => (
                  <tr key={s.id} className="border-b border-border last:border-0">
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium">{s.full_name}</p>
                      <p className="text-xs text-muted-foreground">{s.email}</p>
                    </td>
                    <td className="px-6 py-4 text-sm">{s.enrollment_count}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {new Date(s.joined_date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant="outline"
                        className={
                          s.status === "active"
                            ? "bg-success/10 text-success border-success/20"
                            : "bg-muted text-muted-foreground"
                        }
                      >
                        {s.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <Button size="sm" variant="ghost">View</Button>
                      <Button size="sm" variant="ghost" className="text-destructive">
                        Deactivate
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminStudents;

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getAssignments } from "@/services/assignmentService";

const AdminAssignments = () => {
  const { data: assignments, isLoading, error } = useQuery({
    queryKey: ['assignments'],
    queryFn: getAssignments,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold">Assignment Management</h2>
        <Button>Create Assignment</Button>
      </div>
      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-muted-foreground">Loading assignments...</span>
          </div>
        ) : error ? (
          <div className="py-12 text-center">
            <p className="text-destructive">Failed to load assignments</p>
          </div>
        ) : !assignments || assignments.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground">
            No assignments found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Course</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Due Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Max Marks</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {assignments.map((a: any) => (
                  <tr key={a.id} className="border-b border-border last:border-0">
                    <td className="px-6 py-4 text-sm font-medium">{a.title}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{a.course_title}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {new Date(a.due_date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm">{a.max_marks}</td>
                    <td className="px-6 py-4 flex gap-2">
                      <Button size="sm" variant="ghost">Edit</Button>
                      <Button size="sm" variant="ghost" className="text-destructive">Delete</Button>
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

export default AdminAssignments;

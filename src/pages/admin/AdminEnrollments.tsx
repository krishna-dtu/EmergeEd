import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Plus } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getEnrollments, createEnrollment } from "@/services/enrollmentService";
import { getStudents } from "@/services/studentService";
import { useCourses } from "@/hooks/useCourses";
import { toast } from "sonner";

const AdminEnrollments = () => {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    student_id: "",
    course_id: "",
    enrollment_type: "online" as "online" | "offline",
  });

  const queryClient = useQueryClient();
  const { data: enrollments, isLoading, error } = useQuery({
    queryKey: ['enrollments'],
    queryFn: getEnrollments,
  });

  const { data: students, isLoading: isLoadingStudents } = useQuery({
    queryKey: ['students'],
    queryFn: getStudents,
  });

  const { data: courses, isLoading: isLoadingCourses } = useCourses();

  const createMutation = useMutation({
    mutationFn: createEnrollment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['enrollments'] });
      toast.success("Student enrolled successfully!");
      setIsCreateDialogOpen(false);
      setFormData({
        student_id: "",
        course_id: "",
        enrollment_type: "online",
      });
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to enroll student");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.student_id || !formData.course_id) {
      toast.error("Please select both student and course");
      return;
    }
    createMutation.mutate(formData);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold">Enrollment Management</h2>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Manual Enrollment
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Manual Enrollment</DialogTitle>
              <DialogDescription>
                Enroll a student in a course manually.
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="student">Student *</Label>
                <Select
                  value={formData.student_id}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, student_id: value }))}
                  required
                >
                  <SelectTrigger id="student">
                    <SelectValue placeholder="Select student" />
                  </SelectTrigger>
                  <SelectContent>
                    {isLoadingStudents ? (
                      <div className="p-2 text-sm text-muted-foreground">Loading students...</div>
                    ) : students && students.length > 0 ? (
                      students.map((student: any) => (
                        <SelectItem key={student.id} value={student.id}>
                          {student.full_name} - {student.class_level}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="p-2 text-sm text-muted-foreground">No students available</div>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="course">Course *</Label>
                <Select
                  value={formData.course_id}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, course_id: value }))}
                  required
                >
                  <SelectTrigger id="course">
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>
                  <SelectContent>
                    {isLoadingCourses ? (
                      <div className="p-2 text-sm text-muted-foreground">Loading courses...</div>
                    ) : courses && courses.length > 0 ? (
                      courses.map((course: any) => (
                        <SelectItem key={course.id} value={course.id}>
                          {course.title} - {course.class_level}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="p-2 text-sm text-muted-foreground">No courses available</div>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="enrollment_type">Enrollment Type</Label>
                <Select
                  value={formData.enrollment_type}
                  onValueChange={(value: "online" | "offline") => setFormData(prev => ({ ...prev, enrollment_type: value }))}
                >
                  <SelectTrigger id="enrollment_type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="online">Online</SelectItem>
                    <SelectItem value="offline">Offline</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsCreateDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={createMutation.isPending}>
                  {createMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Enrolling...
                    </>
                  ) : (
                    "Enroll Student"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-muted-foreground">Loading enrollments...</span>
          </div>
        ) : error ? (
          <div className="py-12 text-center">
            <p className="text-destructive">Failed to load enrollments</p>
          </div>
        ) : !enrollments || enrollments.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground">
            No enrollments found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Course</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {enrollments.map((e: any) => (
                  <tr key={e.id} className="border-b border-border last:border-0">
                    <td className="px-6 py-4 text-sm font-medium">{e.student_name}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{e.course_title}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {new Date(e.enrollment_date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm capitalize">{e.enrollment_type}</td>
                    <td className="px-6 py-4">
                      <Button size="sm" variant="ghost" className="text-destructive">
                        Remove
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

export default AdminEnrollments;

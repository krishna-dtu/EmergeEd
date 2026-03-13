import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useCourses, useCreateCourse, useDeleteCourse } from "@/hooks/useCourses";
import { useTeachers } from "@/hooks/useTeachers";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

const AdminCourses = () => {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    teacher_id: "",
    class_level: "",
    subject: "",
    price: "",
    thumbnail: "",
    duration: "",
    is_published: true,
  });

  const { data: courses, isLoading, error } = useCourses();
  const { data: teachers, isLoading: isLoadingTeachers } = useTeachers();
  const createCourseMutation = useCreateCourse();
  const deleteCourseMutation = useDeleteCourse();

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.title || !formData.teacher_id || !formData.class_level || !formData.subject || !formData.price) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      await createCourseMutation.mutateAsync({
        title: formData.title,
        description: formData.description,
        teacher_id: formData.teacher_id,
        class_level: formData.class_level,
        subject: formData.subject,
        price: parseInt(formData.price),
        thumbnail: formData.thumbnail || null,
        duration: formData.duration || null,
        is_published: formData.is_published,
      });

      toast.success("Course created successfully!");
      setIsCreateDialogOpen(false);
      
      // Reset form
      setFormData({
        title: "",
        description: "",
        teacher_id: "",
        class_level: "",
        subject: "",
        price: "",
        thumbnail: "",
        duration: "",
        is_published: true,
      });
    } catch (error) {
      toast.error("Failed to create course");
      console.error(error);
    }
  };

  const handleDelete = async (courseId: string, courseName: string) => {
    if (!confirm(`Are you sure you want to delete "${courseName}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await deleteCourseMutation.mutateAsync(courseId);
      toast.success("Course deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete course");
      console.error(error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold">Course Management</h2>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Course
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Course</DialogTitle>
              <DialogDescription>
                Add a new course to the platform. Fill in all required information.
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="title">Course Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Physics Mastery – Class 12"
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="teacher">Instructor *</Label>
                  <Select
                    value={formData.teacher_id}
                    onValueChange={(value) => handleInputChange("teacher_id", value)}
                    required
                  >
                    <SelectTrigger id="teacher">
                      <SelectValue placeholder="Select instructor" />
                    </SelectTrigger>
                    <SelectContent>
                      {isLoadingTeachers ? (
                        <div className="p-2 text-sm text-muted-foreground">Loading teachers...</div>
                      ) : teachers && teachers.length > 0 ? (
                        teachers.map((teacher: any) => (
                          <SelectItem key={teacher.id} value={teacher.id}>
                            {teacher.full_name} - {teacher.subject}
                          </SelectItem>
                        ))
                      ) : (
                        <div className="p-2 text-sm text-muted-foreground">No teachers available</div>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="class_level">Class Level *</Label>
                  <Select
                    value={formData.class_level}
                    onValueChange={(value) => handleInputChange("class_level", value)}
                    required
                  >
                    <SelectTrigger id="class_level">
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Class 9">Class 9</SelectItem>
                      <SelectItem value="Class 10">Class 10</SelectItem>
                      <SelectItem value="Class 11">Class 11</SelectItem>
                      <SelectItem value="Class 12">Class 12</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject *</Label>
                  <Select
                    value={formData.subject}
                    onValueChange={(value) => handleInputChange("subject", value)}
                    required
                  >
                    <SelectTrigger id="subject">
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Physics">Physics</SelectItem>
                      <SelectItem value="Chemistry">Chemistry</SelectItem>
                      <SelectItem value="Mathematics">Mathematics</SelectItem>
                      <SelectItem value="Biology">Biology</SelectItem>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Computer Science">Computer Science</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price">Price (₹) *</Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="2999"
                    value={formData.price}
                    onChange={(e) => handleInputChange("price", e.target.value)}
                    required
                    min="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">Duration</Label>
                  <Input
                    id="duration"
                    placeholder="e.g., 36 hours"
                    value={formData.duration}
                    onChange={(e) => handleInputChange("duration", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Course description..."
                  rows={3}
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="thumbnail">Thumbnail URL</Label>
                <Input
                  id="thumbnail"
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.thumbnail}
                  onChange={(e) => handleInputChange("thumbnail", e.target.value)}
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="is_published"
                  checked={formData.is_published}
                  onChange={(e) => handleInputChange("is_published", e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <Label htmlFor="is_published" className="cursor-pointer">
                  Publish course immediately
                </Label>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsCreateDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={createCourseMutation.isPending}>
                  {createCourseMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    "Create Course"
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
            <span className="ml-2 text-muted-foreground">Loading courses...</span>
          </div>
        ) : error ? (
          <div className="py-12 text-center">
            <p className="text-destructive">Failed to load courses</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {error instanceof Error ? error.message : "Unknown error"}
            </p>
          </div>
        ) : !courses || courses.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground">
            No courses found. Create your first course to get started.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Course</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Instructor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Class</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Enrolled</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.id} className="border-b border-border last:border-0">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={c.thumbnail || "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=250&fit=crop"}
                          alt=""
                          className="h-8 w-12 rounded object-cover"
                        />
                        <span className="text-sm font-medium">{c.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {c.teacher?.full_name || "Unknown"}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline">{c.class_level}</Badge>
                    </td>
                    <td className="px-6 py-4 text-sm">₹{c.price.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm">{c.total_enrolled}</td>
                    <td className="px-6 py-4 flex gap-2">
                      <Button size="sm" variant="ghost">
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDelete(c.id, c.title)}
                        disabled={deleteCourseMutation.isPending}
                      >
                        {deleteCourseMutation.isPending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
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

export default AdminCourses;

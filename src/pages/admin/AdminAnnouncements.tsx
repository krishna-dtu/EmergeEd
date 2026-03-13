import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAnnouncements, createAnnouncement } from "@/services/announcementService";
import { useCourses } from "@/hooks/useCourses";
import { toast } from "sonner";

const AdminAnnouncements = () => {
  const [formData, setFormData] = useState({
    title: "",
    message: "",
    course_id: "",
  });

  const queryClient = useQueryClient();
  const { data: announcements, isLoading } = useQuery({
    queryKey: ['announcements'],
    queryFn: getAnnouncements,
  });
  const { data: courses } = useCourses();

  const createMutation = useMutation({
    mutationFn: createAnnouncement,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] });
      toast.success("Announcement published!");
      setFormData({ title: "", message: "", course_id: "" });
    },
    onError: () => {
      toast.error("Failed to publish announcement");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    createMutation.mutate({
      title: formData.title,
      message: formData.message,
      course_id: formData.course_id || undefined,
      created_by: '00000000-0000-0000-0000-000000000001', // TODO: Get from auth
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-bold">Announcements</h2>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-display text-lg font-semibold mb-4">Create Announcement</h3>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Announcement title"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message *</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                rows={4}
                placeholder="Write your announcement..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="course">Target Course</Label>
              <Select value={formData.course_id} onValueChange={(v) => setFormData(prev => ({ ...prev, course_id: v }))}>
                <SelectTrigger>
                  <SelectValue placeholder="All Courses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Courses</SelectItem>
                  {courses?.map((c: any) => (
                    <SelectItem key={c.id} value={c.id}>{c.title}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button className="w-full" type="submit" disabled={createMutation.isPending}>
              {createMutation.isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Publishing...</> : "Publish Announcement"}
            </Button>
          </form>
        </div>
        <div className="space-y-4">
          <h3 className="font-display text-lg font-semibold">Recent Announcements</h3>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : !announcements || announcements.length === 0 ? (
            <p className="text-sm text-muted-foreground">No announcements yet.</p>
          ) : (
            announcements.map((a: any) => (
              <div key={a.id} className="rounded-xl border border-border bg-card p-4 shadow-card">
                <h4 className="text-sm font-semibold">{a.title}</h4>
                <p className="mt-1 text-xs text-muted-foreground">{a.message}</p>
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{a.course?.title || 'All Courses'}</span>
                  <span>{new Date(a.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminAnnouncements;

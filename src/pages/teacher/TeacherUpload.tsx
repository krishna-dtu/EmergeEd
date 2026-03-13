import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const TeacherUpload = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-bold">Upload Lecture</h2>
    <div className="mx-auto max-w-2xl rounded-xl border border-border bg-card p-8 shadow-card">
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <div><label className="text-sm font-medium">Lecture Title</label><Input className="mt-1" placeholder="e.g. Introduction to Mechanics" /></div>
        <div>
          <label className="text-sm font-medium">Select Course</label>
          <Select>
            <SelectTrigger className="mt-1"><SelectValue placeholder="Choose a course" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Physics Mastery – Class 12</SelectItem>
              <SelectItem value="6">Physics Fundamentals – Class 9</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div><label className="text-sm font-medium">Video URL</label><Input className="mt-1" placeholder="https://youtube.com/..." /></div>
        <div><label className="text-sm font-medium">Description</label><Textarea className="mt-1" rows={4} placeholder="Brief lecture description..." /></div>
        <div>
          <label className="text-sm font-medium">Resources (PDF, docs)</label>
          <div className="mt-1 rounded-lg border-2 border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            Drag & drop files here or click to browse
          </div>
        </div>
        <Button className="w-full" size="lg">Upload Lecture</Button>
      </form>
    </div>
  </div>
);

export default TeacherUpload;

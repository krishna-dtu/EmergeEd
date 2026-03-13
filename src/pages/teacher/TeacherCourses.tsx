import { courses } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Users, BookOpen } from "lucide-react";

const TeacherCourses = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-bold">My Courses</h2>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {courses.filter(c => c.instructor === "Dr. Rajesh Kumar").map((c) => (
        <div key={c.id} className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
          <img src={c.thumbnail} alt={c.title} className="h-40 w-full object-cover" />
          <div className="p-5">
            <h3 className="font-display font-semibold">{c.title}</h3>
            <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{c.enrolled} students</span>
              <span className="flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" />{c.lectures} lectures</span>
            </div>
            <Button className="mt-4 w-full" variant="outline">Manage Course</Button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default TeacherCourses;

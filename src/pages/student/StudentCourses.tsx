import { courses } from "@/data/mockData";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const StudentCourses = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-bold">My Courses</h2>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {courses.slice(0, 3).map((c) => {
        const progress = Math.floor(Math.random() * 60 + 20);
        return (
          <div key={c.id} className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
            <img src={c.thumbnail} alt={c.title} className="h-40 w-full object-cover" />
            <div className="p-5">
              <h3 className="font-display font-semibold">{c.title}</h3>
              <p className="text-sm text-muted-foreground">{c.instructor}</p>
              <div className="mt-3">
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                  <span>Progress</span><span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
              <Button className="mt-4 w-full" asChild>
                <Link to={`/dashboard/lecture/${c.id}`}>Continue Watching</Link>
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export default StudentCourses;

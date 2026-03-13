import { useParams, Link } from "react-router-dom";
import { courses } from "@/data/mockData";
import { PlayCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const LecturePage = () => {
  const { courseId } = useParams();
  const course = courses.find((c) => c.id === courseId) || courses[0];

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Video Player */}
        <div className="lg:col-span-2">
          <div className="aspect-video rounded-xl bg-foreground/5 border border-border flex items-center justify-center">
            <div className="text-center">
              <PlayCircle className="mx-auto h-16 w-16 text-primary" />
              <p className="mt-2 text-sm text-muted-foreground">Video Player</p>
              <p className="text-xs text-muted-foreground">{course.curriculum[0]}</p>
            </div>
          </div>
          <div className="mt-4">
            <h2 className="font-display text-xl font-bold">{course.curriculum[0]}</h2>
            <p className="text-sm text-muted-foreground">{course.title} · {course.instructor}</p>
            <Progress value={35} className="mt-3 h-2" />
            <p className="mt-1 text-xs text-muted-foreground">35% complete</p>
          </div>

          {/* Assignment Section */}
          <div className="mt-6 rounded-xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-display font-semibold">Lecture Assignment</h3>
            <p className="mt-2 text-sm text-muted-foreground">Complete the practice problems for this lecture.</p>
            <div className="mt-4 flex gap-3">
              <Button size="sm">Upload Submission</Button>
              <Button size="sm" variant="outline">View Details</Button>
            </div>
          </div>
        </div>

        {/* Lecture List */}
        <div className="rounded-xl border border-border bg-card p-4 shadow-card">
          <h3 className="font-display font-semibold mb-3">Course Content</h3>
          <div className="space-y-1">
            {course.curriculum.map((item, i) => (
              <button key={i} className={`flex w-full items-center gap-3 rounded-lg p-3 text-left text-sm transition-colors ${i === 0 ? "bg-primary/10 text-primary" : "hover:bg-muted text-muted-foreground"}`}>
                {i < 2 ? <CheckCircle className="h-4 w-4 shrink-0 text-success" /> : <PlayCircle className="h-4 w-4 shrink-0" />}
                <span className="truncate">{item}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LecturePage;

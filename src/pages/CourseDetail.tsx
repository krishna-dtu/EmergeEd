import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, BookOpen, Users, PlayCircle, ArrowLeft, Loader2 } from "lucide-react";
import { useCourse } from "@/hooks/useCourses";

const CourseDetail = () => {
  const { id } = useParams();
  const { data: course, isLoading, error } = useCourse(id);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Loading course details...</p>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold">Course Not Found</h1>
        <p className="mt-2 text-muted-foreground">The course you're looking for doesn't exist or has been removed.</p>
        <Button className="mt-4" asChild><Link to="/courses">Back to Courses</Link></Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/courses" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />Back to Courses
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <img 
            src={course.thumbnail || 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=250&fit=crop'} 
            alt={course.title} 
            className="h-64 w-full rounded-xl object-cover lg:h-80" 
          />
          <div className="mt-6">
            <Badge className="bg-primary text-primary-foreground">{course.class_level}</Badge>
            <h1 className="mt-3 font-display text-3xl font-bold">{course.title}</h1>
            <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-warning text-warning" />
                {course.rating} ({course.total_reviews} reviews)
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                {course.total_enrolled} enrolled
              </span>
            </div>
            <p className="mt-6 text-muted-foreground">{course.description || 'No description available.'}</p>

            <h2 className="mt-8 font-display text-xl font-semibold">Course Information</h2>
            <div className="mt-4 space-y-2">
              <p className="text-sm text-muted-foreground">This course contains {course.total_lectures} lectures covering all essential topics.</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-xl border border-border bg-card p-6 shadow-card">
            <p className="font-display text-3xl font-bold text-foreground">₹{course.price.toLocaleString()}</p>
            <Button className="mt-4 w-full" size="lg">Buy Course</Button>
            <Button variant="outline" className="mt-2 w-full" size="lg" asChild>
              <Link to="/signup">Enroll Free Trial</Link>
            </Button>
            <div className="mt-6 space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {course.duration || 'N/A'} of content
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                {course.total_lectures} lectures
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                {course.total_enrolled} students enrolled
              </div>
            </div>
            <div className="mt-6 border-t border-border pt-6">
              <h3 className="font-semibold">Instructor</h3>
              <div className="mt-2 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {course.teacher?.avatar || course.teacher?.full_name?.substring(0, 2).toUpperCase() || 'UK'}
                </div>
                <div>
                  <p className="font-medium text-foreground">{course.teacher?.full_name || 'Unknown'}</p>
                  <p className="text-xs text-muted-foreground">{course.class_level} · {course.teacher?.subject || 'Subject'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;

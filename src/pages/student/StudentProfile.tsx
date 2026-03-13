import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { courses } from "@/data/mockData";

const StudentProfile = () => (
  <div className="space-y-6">
    <h2 className="font-display text-2xl font-bold">Profile</h2>
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-xl border border-border bg-card p-6 shadow-card text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 font-display text-3xl font-bold text-primary">S</div>
        <h3 className="mt-4 font-display text-lg font-semibold">Student User</h3>
        <p className="text-sm text-muted-foreground">student@emergeed.com</p>
        <p className="mt-2 text-xs text-muted-foreground">Joined March 2026</p>
        <div className="mt-4 grid grid-cols-2 gap-4 text-center">
          <div className="rounded-lg bg-muted p-3"><p className="font-display text-xl font-bold text-primary">3</p><p className="text-xs text-muted-foreground">Courses</p></div>
          <div className="rounded-lg bg-muted p-3"><p className="font-display text-xl font-bold text-success">87%</p><p className="text-xs text-muted-foreground">Avg Score</p></div>
        </div>
      </div>
      <div className="lg:col-span-2 rounded-xl border border-border bg-card p-6 shadow-card">
        <h3 className="font-display text-lg font-semibold mb-4">Edit Profile</h3>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="text-sm font-medium">Full Name</label><Input className="mt-1" defaultValue="Student User" /></div>
            <div><label className="text-sm font-medium">Email</label><Input className="mt-1" defaultValue="student@emergeed.com" /></div>
            <div><label className="text-sm font-medium">Phone</label><Input className="mt-1" placeholder="+91 98765 43210" /></div>
            <div><label className="text-sm font-medium">Class</label><Input className="mt-1" defaultValue="Class 12" /></div>
          </div>
          <Button>Save Changes</Button>
        </form>
      </div>
    </div>
  </div>
);

export default StudentProfile;

import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/Logo";

const Signup = () => (
  <div className="flex min-h-screen items-center justify-center bg-background px-4">
    <div className="w-full max-w-md">
      <div className="flex flex-col items-center text-center">
        <Logo size="lg" />
        <h1 className="mt-4 font-display text-2xl font-bold">Create your account</h1>
        <p className="mt-1 text-sm text-muted-foreground">Start your learning journey with EmergeEd</p>
      </div>
      <div className="mt-8 rounded-xl border border-border bg-card p-8 shadow-card">
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div><label className="text-sm font-medium">Full Name</label><Input className="mt-1" placeholder="John Doe" /></div>
          <div><label className="text-sm font-medium">Email</label><Input className="mt-1" type="email" placeholder="you@example.com" /></div>
          <div><label className="text-sm font-medium">Password</label><Input className="mt-1" type="password" placeholder="••••••••" /></div>
          <div><label className="text-sm font-medium">Confirm Password</label><Input className="mt-1" type="password" placeholder="••••••••" /></div>
          <Button className="w-full" size="lg">Create Account</Button>
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account? <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  </div>
);

export default Signup;

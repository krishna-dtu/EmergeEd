import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/Logo";

const Login = () => (
  <div className="flex min-h-screen items-center justify-center bg-background px-4">
    <div className="w-full max-w-md">
      <div className="flex flex-col items-center text-center">
        <Logo size="lg" />
        <h1 className="mt-4 font-display text-2xl font-bold">Welcome back</h1>
        <p className="mt-1 text-sm text-muted-foreground">Sign in to your EmergeEd account</p>
      </div>
      <div className="mt-8 rounded-xl border border-border bg-card p-8 shadow-card">
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div><label className="text-sm font-medium">Email</label><Input className="mt-1" type="email" placeholder="you@example.com" /></div>
          <div><label className="text-sm font-medium">Password</label><Input className="mt-1" type="password" placeholder="••••••••" /></div>
          <Button className="w-full" size="lg" asChild><Link to="/dashboard">Sign In</Link></Button>
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don't have an account? <Link to="/signup" className="font-medium text-primary hover:underline">Sign up</Link>
        </p>
        <div className="mt-4 flex justify-center gap-4 text-xs text-muted-foreground">
          <Link to="/dashboard" className="hover:text-primary">Student Demo</Link>
          <Link to="/teacher" className="hover:text-primary">Teacher Demo</Link>
          <Link to="/admin" className="hover:text-primary">Admin Demo</Link>
        </div>
      </div>
    </div>
  </div>
);

export default Login;

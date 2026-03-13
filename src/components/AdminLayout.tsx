import { Outlet, Link, useLocation } from "react-router-dom";
import { LayoutDashboard, BookOpen, Video, ClipboardCheck, Users, UserCheck, CreditCard, Bell, BarChart3, FileText, Settings, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/Logo";

const navItems = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/admin/courses", icon: BookOpen, label: "Courses" },
  { to: "/admin/lectures", icon: Video, label: "Lectures" },
  { to: "/admin/assignments", icon: ClipboardCheck, label: "Assignments" },
  { to: "/admin/teachers", icon: UserCheck, label: "Teachers" },
  { to: "/admin/students", icon: Users, label: "Students" },
  { to: "/admin/enrollments", icon: Users, label: "Enrollments" },
  { to: "/admin/announcements", icon: Bell, label: "Announcements" },
  { to: "/admin/analytics", icon: BarChart3, label: "Analytics" },
  { to: "/admin/content", icon: FileText, label: "Content Manager" },
  { to: "/admin/payments", icon: CreditCard, label: "Payments" },
  { to: "/admin/settings", icon: Settings, label: "Settings" },
];

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen">
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-foreground/20 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-card transition-transform lg:static lg:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex h-16 items-center gap-2 border-b border-border px-6">
          <Logo size="sm" />
          <button className="ml-auto lg:hidden" onClick={() => setSidebarOpen(false)}><X className="h-5 w-5" /></button>
        </div>
        <nav className="flex-1 space-y-1 overflow-auto p-4">
          {navItems.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link key={item.to} to={item.to} onClick={() => setSidebarOpen(false)}
                className={cn("flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}>
                <item.icon className="h-4 w-4" />{item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-border p-4">
          <Link to="/" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted">
            <LogOut className="h-4 w-4" />Logout
          </Link>
        </div>
      </aside>
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center gap-4 border-b border-border bg-card px-6">
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)}><Menu className="h-5 w-5" /></button>
          <h1 className="font-display text-lg font-semibold">Admin Panel</h1>
          <div className="ml-auto flex h-8 w-8 items-center justify-center rounded-full gradient-primary text-sm font-bold text-primary-foreground">A</div>
        </header>
        <main className="flex-1 overflow-auto bg-background p-6"><Outlet /></main>
      </div>
    </div>
  );
};

export default AdminLayout;
